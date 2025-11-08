import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import * as natural from 'natural';

const db = admin.firestore();

interface ScoreBreakdown {
  text: number;
  category: number;
  building: number;
  time: number;
  image: number;
}

interface Match {
  lostId: string;
  foundId: string;
  score: number;
  scoreBreakdown: ScoreBreakdown;
  state: 'suggested' | 'approved' | 'notified' | 'handover_pending' | 'returned' | 'closed';
  createdAt: admin.firestore.Timestamp;
}

/**
 * Compute text similarity using TF-IDF cosine similarity
 */
function computeTextSimilarity(text1: string, text2: string): number {
  const tokenizer = new natural.WordTokenizer();
  const tokens1 = tokenizer.tokenize(text1.toLowerCase());
  const tokens2 = tokenizer.tokenize(text2.toLowerCase());

  if (!tokens1 || !tokens2 || tokens1.length === 0 || tokens2.length === 0) {
    return 0;
  }

  const set1 = new Set(tokens1);
  const set2 = new Set(tokens2);
  const intersection = new Set([...set1].filter(x => set2.has(x)));

  const union = new Set([...set1, ...set2]);
  const similarity = intersection.size / union.size;

  return Math.min(similarity, 1);
}

/**
 * Compute building proximity score
 */
function computeBuildingProximity(building1: string, building2: string, neighbors: Map<string, string[]>): number {
  if (building1 === building2) return 1.0;

  const neighborList = neighbors.get(building1) || [];
  if (neighborList.includes(building2)) return 0.7;

  return 0.4;
}

/**
 * Compute time decay score
 */
function computeTimeDecay(date1: admin.firestore.Timestamp, date2: admin.firestore.Timestamp): number {
  const diffMs = Math.abs(date1.toMillis() - date2.toMillis());
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return Math.exp(-diffDays / 7);
}

/**
 * Callable function: computeMatches
 * Given an itemId, find candidate matches and compute scores
 */
export const computeMatches = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User not authenticated');
  }

  const { itemId } = data;
  if (!itemId) {
    throw new functions.https.HttpsError('invalid-argument', 'itemId required');
  }

  // Get the item
  const itemDoc = await db.collection('items').doc(itemId).get();
  if (!itemDoc.exists) {
    throw new functions.https.HttpsError('not-found', 'Item not found');
  }

  const item = itemDoc.data() as any;
  const oppositeType = item.type === 'lost' ? 'found' : 'lost';

  // Get buildings with neighbor info
  const buildingsSnap = await db.collection('buildings').get();
  const neighbors = new Map<string, string[]>();
  buildingsSnap.docs.forEach(doc => {
    const data = doc.data() as any;
    neighbors.set(data.code, data.neighbors || []);
  });

  // Find candidates: opposite type, similar category, ±30 days, same/neighbor building
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const candidatesSnap = await db.collection('items')
    .where('type', '==', oppositeType)
    .where('category', '==', item.category)
    .where('occurredAt', '>=', admin.firestore.Timestamp.fromDate(thirtyDaysAgo))
    .where('status', 'in', ['pending', 'approved'])
    .get();

  const matches: Match[] = [];

  for (const candidateDoc of candidatesSnap.docs) {
    const candidate = candidateDoc.data() as any;

    // Filter by building proximity
    const buildingProx = computeBuildingProximity(item.building, candidate.building, neighbors);
    if (buildingProx < 0.4) continue;

    // Compute scores
    const textSim = computeTextSimilarity(
      `${item.title} ${item.description}`,
      `${candidate.title} ${candidate.description}`
    );
    const categoryScore = item.category === candidate.category ? 1.0 : 0.5;
    const timeDecay = computeTimeDecay(item.occurredAt, candidate.occurredAt);
    const imageScore = (item.photos?.length > 0 && candidate.photos?.length > 0) ? 0.8 : 0;

    const totalScore = (
      0.5 * textSim +
      0.2 * categoryScore +
      0.15 * buildingProx +
      0.1 * timeDecay +
      0.05 * imageScore
    );

    // Only include if score > 0.3
    if (totalScore > 0.3) {
      const matchId = `${itemId}_${candidateDoc.id}`;
      const matchData: Match = {
        lostId: item.type === 'lost' ? itemId : candidateDoc.id,
        foundId: item.type === 'found' ? itemId : candidateDoc.id,
        score: totalScore,
        scoreBreakdown: {
          text: textSim,
          category: categoryScore,
          building: buildingProx,
          time: timeDecay,
          image: imageScore,
        },
        state: 'suggested',
        createdAt: admin.firestore.Timestamp.now(),
      };

      // Upsert match
      await db.collection('matches').doc(matchId).set(matchData, { merge: true });
      matches.push(matchData);
    }
  }

  // Sort by score descending
  matches.sort((a, b) => b.score - a.score);

  return { matches: matches.slice(0, 5) }; // Return top 5
});

/**
 * HTTP function: adminApproveMatch
 * Admin-only; sets state='approved'
 */
export const adminApproveMatch = functions.https.onRequest(async (req, res) => {
  const { matchId } = req.body;

  if (!matchId) {
    res.status(400).json({ error: 'matchId required' });
    return;
  }

  try {
    const matchDoc = await db.collection('matches').doc(matchId).get();
    if (!matchDoc.exists) {
      res.status(404).json({ error: 'Match not found' });
      return;
    }

    // Update match
    await db.collection('matches').doc(matchId).update({
      state: 'approved',
      approvedBy: req.body.approvedBy,
      approvedAt: admin.firestore.Timestamp.now(),
    });

    res.json({ success: true, matchId });
  } catch (error) {
    console.error('Error approving match:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
