// Firestore and API module
import { db, functions } from './firebase.js';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  addDoc,
  Timestamp,
} from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js';
import {
  httpsCallable,
} from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-functions.js';
import { uploadToCloudinary } from './cloudinary.js';

/**
 * Users API
 */
export async function getUser(uid) {
  const userDoc = await getDoc(doc(db, 'users', uid));
  return userDoc.exists() ? userDoc.data() : null;
}

export async function updateUser(uid, data) {
  await updateDoc(doc(db, 'users', uid), data);
}

/**
 * Items API
 */
export async function createItem(itemData) {
  const docRef = await addDoc(collection(db, 'items'), {
    ...itemData,
    createdAt: Timestamp.now(),
  });
  return docRef.id;
}

export async function getItem(itemId) {
  const itemDoc = await getDoc(doc(db, 'items', itemId));
  return itemDoc.exists() ? { id: itemDoc.id, ...itemDoc.data() } : null;
}

export async function updateItem(itemId, data) {
  await updateDoc(doc(db, 'items', itemId), data);
}

export async function deleteItem(itemId) {
  await deleteDoc(doc(db, 'items', itemId));
}

export async function getItems(filters = {}, pageSize = 20, pageToken = null) {
  let q = collection(db, 'items');
  const constraints = [];

  if (filters.type) {
    constraints.push(where('type', '==', filters.type));
  }
  if (filters.building) {
    constraints.push(where('building', '==', filters.building));
  }
  if (filters.category) {
    constraints.push(where('category', '==', filters.category));
  }
  if (filters.status) {
    constraints.push(where('status', '==', filters.status));
  }
  if (filters.postedBy) {
    constraints.push(where('postedBy', '==', filters.postedBy));
  }

  constraints.push(orderBy('createdAt', 'desc'));
  constraints.push(limit(pageSize + 1));

  if (pageToken) {
    constraints.push(startAfter(pageToken));
  }

  const q_obj = query(q, ...constraints);
  const snapshot = await getDocs(q_obj);

  const items = [];
  let nextPageToken = null;

  snapshot.forEach((doc, index) => {
    if (index < pageSize) {
      items.push({ id: doc.id, ...doc.data() });
    } else {
      nextPageToken = doc;
    }
  });

  return { items, nextPageToken };
}

export async function getItemsByUser(uid) {
  const q = query(
    collection(db, 'items'),
    where('postedBy', '==', uid),
    orderBy('createdAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

/**
 * Matches API
 */
export async function getMatch(matchId) {
  const matchDoc = await getDoc(doc(db, 'matches', matchId));
  return matchDoc.exists() ? { id: matchDoc.id, ...matchDoc.data() } : null;
}

export async function createMatch(matchData) {
  const docRef = await addDoc(collection(db, 'matches'), {
    ...matchData,
    createdAt: Timestamp.now(),
  });
  return docRef.id;
}

export async function updateMatch(matchId, data) {
  await updateDoc(doc(db, 'matches', matchId), data);
}

export async function getMatches(filters = {}) {
  let constraints = [];

  if (filters.state) {
    constraints.push(where('state', '==', filters.state));
  }

  constraints.push(orderBy('createdAt', 'desc'));

  const q = query(collection(db, 'matches'), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

/**
 * Chat API
 */
export async function sendMessage(matchId, message, userId) {
  const messagesRef = collection(db, 'matches', matchId, 'messages');
  const docRef = await addDoc(messagesRef, {
    by: userId,
    text: message,
    at: Timestamp.now(),
  });
  return docRef.id;
}

export async function getMessages(matchId) {
  const q = query(
    collection(db, 'matches', matchId, 'messages'),
    orderBy('at', 'asc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

/**
 * Buildings API
 */
export async function getBuildings() {
  const snapshot = await getDocs(collection(db, 'buildings'));
  return snapshot.docs.map(doc => ({ code: doc.id, ...doc.data() }));
}

export async function getBuilding(code) {
  const buildingDoc = await getDoc(doc(db, 'buildings', code));
  return buildingDoc.exists() ? { code: buildingDoc.id, ...buildingDoc.data() } : null;
}

/**
 * Storage API - Cloudinary
 */
export async function uploadItemPhoto(itemId, file) {
  // Compress image if needed
  const compressedFile = await compressImage(file);
  
  // Upload to Cloudinary with folder structure
  const url = await uploadToCloudinary(compressedFile, `items/${itemId}`);
  return url;
}

export async function uploadUserPhoto(uid, file) {
  // Compress image if needed
  const compressedFile = await compressImage(file);
  
  // Upload to Cloudinary with folder structure
  const url = await uploadToCloudinary(compressedFile, `users/${uid}`);
  return url;
}

export async function deletePhoto(publicId) {
  // Note: Deletion requires server-side authentication with Cloudinary API key
  // For now, we log a warning. Implement deletion on your backend for security.
  console.warn('Image deletion should be handled server-side for security');
  // You can call a backend endpoint here that handles the deletion
}

/**
 * Compress image using canvas
 */
async function compressImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxWidth = 1200;
        const maxHeight = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob((blob) => {
          resolve(blob);
        }, 'image/jpeg', 0.8);
      };
    };
  });
}

/**
 * Cloud Functions
 */
export async function computeMatches(itemId) {
  const callable = httpsCallable(functions, 'computeMatches');
  const result = await callable({ itemId });
  return result.data;
}

export async function deskHandover(matchId) {
  const callable = httpsCallable(functions, 'deskHandover');
  const result = await callable({ matchId });
  return result.data;
}

/**
 * Audit Logs API
 */
export async function addAuditLog(actor, action, targetType, targetId, meta = {}) {
  await addDoc(collection(db, 'auditLogs'), {
    actor,
    action,
    targetType,
    targetId,
    meta,
    at: Timestamp.now(),
  });
}

export async function getAuditLogs(limit_count = 100) {
  const q = query(
    collection(db, 'auditLogs'),
    orderBy('at', 'desc'),
    limit(limit_count)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}
