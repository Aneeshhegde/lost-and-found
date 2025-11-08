// Firebase initialization
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js';
import { getFunctions } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-functions.js';

const firebaseConfig = {
  apiKey: 'AIzaSyBbN0sOaEPOvrXJ46oxwimX5sr0NayklLs',
  authDomain: 'lost-and-found-6100a.firebaseapp.com',
  projectId: 'lost-and-found-6100a',
  storageBucket: 'lost-and-found-6100a.firebasestorage.app',
  messagingSenderId: '897964923008',
  appId: '1:897964923008:web:9fd64e990fa2253ca32e65',
  measurementId: 'G-XB2EMLP4JW',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app, 'asia-south1');

// Set functions region
import { connectFunctionsEmulator } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-functions.js';
// Uncomment for emulator:
// connectFunctionsEmulator(functions, 'localhost', 5001);
