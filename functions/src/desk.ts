import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

/**
 * Callable function: deskHandover
 * Move 'handover_pending' → 'returned'; mark both items returned/closed
 */
export const deskHandover = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User not authenticated');
  }

  const { matchId } = data;
  if (!matchId) {
    throw new functions.https.HttpsError('invalid-argument', 'matchId required');
  }

  try {
    const matchDoc = await db.collection('matches').doc(matchId).get();
    if (!matchDoc.exists) {
      throw new functions.https.HttpsError('not-found', 'Match not found');
    }

    const match = matchDoc.data() as any;

    // Update match
    await db.collection('matches').doc(matchId).update({
      state: 'returned',
    });

    // Update both items
    await db.collection('items').doc(match.lostId).update({
      status: 'returned',
    });

    await db.collection('items').doc(match.foundId).update({
      status: 'closed',
    });

    // Write audit log
    await db.collection('auditLogs').add({
      actor: context.auth.uid,
      action: 'desk_handover',
      targetType: 'match',
      targetId: matchId,
      meta: { lostId: match.lostId, foundId: match.foundId },
      at: admin.firestore.Timestamp.now(),
    });

    return { success: true, matchId };
  } catch (error) {
    console.error('Error in deskHandover:', error);
    throw new functions.https.HttpsError('internal', 'Internal server error');
  }
});
