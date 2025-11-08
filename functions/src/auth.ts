import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();
const auth = admin.auth();

/**
 * Auth onCreate trigger
 * - Enforce @drait.edu.in domain
 * - Set custom claims (role='student')
 * - Create users/{uid} document
 * - Disable non-drait accounts
 */
export const onAuthCreate = functions.auth.user().onCreate(async (user) => {
  const email = user.email || '';

  // Check domain
  if (!email.endsWith('@drait.edu.in')) {
    // Disable account
    await auth.updateUser(user.uid, { disabled: true });
    console.log(`Blocked non-drait account: ${email}`);
    return;
  }

  // Set custom claims
  await auth.setCustomUserClaims(user.uid, { role: 'student' });

  // Create user document
  const userData = {
    name: user.displayName || '',
    email: email,
    role: 'student',
    photoUrl: user.photoURL || '',
    createdAt: admin.firestore.Timestamp.now(),
  };

  await db.collection('users').doc(user.uid).set(userData);
  console.log(`Created user document for ${email}`);
});

/**
 * Auth onDelete trigger
 * - Clean up user document
 */
export const onAuthDelete = functions.auth.user().onDelete(async (user) => {
  await db.collection('users').doc(user.uid).delete();
  console.log(`Deleted user document for ${user.uid}`);
});
