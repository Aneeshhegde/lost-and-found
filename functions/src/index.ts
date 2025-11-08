import * as admin from 'firebase-admin';

// Initialize Firebase Admin SDK
admin.initializeApp();

// Export all functions
export { onAuthCreate, onAuthDelete } from './auth';
export { computeMatches, adminApproveMatch } from './matching';
export { onMatchApproved } from './email';
export { deskHandover } from './desk';
