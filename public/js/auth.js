// Authentication module
import { auth } from './firebase.js';
import {
  signInWithPopup,
  GoogleAuthProvider,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  signOut,
  onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js';

const DRAIT_DOMAIN = '@drait.edu.in';

/**
 * Sign in with Google
 */
export async function signInWithGoogle() {
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ hd: 'drait.edu.in' });
    
    // Add persistence to prevent redirect loops
    const result = await signInWithPopup(auth, provider);
    
    // Verify domain
    const email = result.user.email;
    if (!email.endsWith(DRAIT_DOMAIN)) {
      await signOut(auth);
      throw new Error(`Only ${DRAIT_DOMAIN} emails are allowed`);
    }
    
    // Wait a moment for auth state to update
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return result.user;
  } catch (error) {
    console.error('Google sign-in error:', error);
    // Don't throw popup-related errors
    if (error.code === 'auth/popup-closed-by-user') {
      throw new Error('Sign-in popup was closed');
    }
    throw error;
  }
}

/**
 * Send sign-in link to email
 */
export async function sendEmailSignInLink(email) {
  if (!email.endsWith(DRAIT_DOMAIN)) {
    throw new Error(`Only ${DRAIT_DOMAIN} emails are allowed`);
  }

  try {
    // Use root URL for email link
    const baseUrl = window.location.origin;
    const actionCodeSettings = {
      url: `${baseUrl}/?emailSignIn=true`,
      handleCodeInApp: true,
    };

    await sendSignInLinkToEmail(auth, email, actionCodeSettings);
    window.localStorage.setItem('emailForSignIn', email);
    return true;
  } catch (error) {
    console.error('Email sign-in link error:', error);
    throw error;
  }
}

/**
 * Complete email sign-in
 */
export async function completeEmailSignIn(email) {
  try {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      const result = await signInWithEmailLink(auth, email, window.location.href);
      window.localStorage.removeItem('emailForSignIn');
      return result.user;
    }
  } catch (error) {
    console.error('Email sign-in completion error:', error);
    throw error;
  }
}

/**
 * Sign out
 */
export async function logout() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Sign-out error:', error);
    throw error;
  }
}

/**
 * Get current user
 */
export function getCurrentUser() {
  return auth.currentUser;
}

/**
 * On auth state changed
 */
export function onAuthChange(callback) {
  return onAuthStateChanged(auth, callback);
}

/**
 * Check if user is authenticated and has drait email
 */
export function isAuthenticated() {
  const user = getCurrentUser();
  return user && user.email && user.email.endsWith(DRAIT_DOMAIN);
}

/**
 * Get user role from custom claims
 */
export async function getUserRole() {
  const user = getCurrentUser();
  if (!user) return null;
  
  const idTokenResult = await user.getIdTokenResult();
  return idTokenResult.claims.role || 'student';
}

/**
 * Check if user is admin
 */
export async function isAdmin() {
  const role = await getUserRole();
  return role === 'admin';
}

/**
 * Check if user is desk staff
 */
export async function isDesk() {
  const role = await getUserRole();
  return role === 'desk';
}

/**
 * Redirect to login if not authenticated
 */
export function requireAuth() {
  // Check if user just logged in
  const justLoggedIn = sessionStorage.getItem('justLoggedIn');
  
  if (justLoggedIn) {
    // Clear the flag and allow access
    sessionStorage.removeItem('justLoggedIn');
    return;
  }
  
  // Wait a moment for auth to initialize
  setTimeout(() => {
    const user = getCurrentUser();
    if (!user || !isAuthenticated()) {
      window.location.href = '/login.html';
    }
  }, 500);
}
