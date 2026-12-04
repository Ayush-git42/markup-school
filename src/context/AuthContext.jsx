import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider, isFirebaseConfigured } from '../firebase/config';

const AuthContext = createContext(null);

/**
 * Strictly zero-demo-data initial profile for every new Firebase user.
 */
function buildInitialUserDoc(firebaseUser, explicitName = '') {
  const fallbackName =
    explicitName.trim() ||
    firebaseUser.displayName ||
    firebaseUser.email?.split('@')[0] ||
    'Developer';

  return {
    uid: firebaseUser.uid,
    displayName: fallbackName,
    email: firebaseUser.email || '',
    photoURL: firebaseUser.photoURL || null,
    xp: 0,
    level: 1,
    streak: 0,
    lastActiveDate: null,
    completedChallenges: [],
    propertyMastery: {},
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

async function ensureUserDocument(firebaseUser, explicitName = '') {
  if (!db || !firebaseUser) return;
  const userRef = doc(db, 'users', firebaseUser.uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    await setDoc(userRef, buildInitialUserDoc(firebaseUser, explicitName));
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) {
      setLoading(false);
      return undefined;
    }

    let unsubscribeProfile = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (unsubscribeProfile) {
        unsubscribeProfile();
        unsubscribeProfile = null;
      }

      if (!firebaseUser) {
        setUser(null);
        setUserProfile(null);
        setLoading(false);
        return;
      }

      setUser(firebaseUser);

      try {
        await ensureUserDocument(firebaseUser);
        const userRef = doc(db, 'users', firebaseUser.uid);

        unsubscribeProfile = onSnapshot(
          userRef,
          (snapshot) => {
            if (snapshot.exists()) {
              setUserProfile(snapshot.data());
            }
            setLoading(false);
          },
          () => {
            setLoading(false);
          }
        );
      } catch {
        setLoading(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };
  }, []);

  const requireConfigured = () => {
    if (!isFirebaseConfigured || !auth || !db) {
      throw new Error(
        'Firebase environment variables are not configured yet. Add your keys to .env and restart the dev server.'
      );
    }
  };

  const signInWithGoogle = async () => {
    requireConfigured();
    const credential = await signInWithPopup(auth, googleProvider);
    await ensureUserDocument(credential.user);
    return credential.user;
  };

  const registerWithEmail = async ({ displayName, email, password }) => {
    requireConfigured();
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const trimmedName = displayName?.trim();
    if (trimmedName) {
      await updateProfile(credential.user, { displayName: trimmedName });
    }
    await ensureUserDocument(credential.user, trimmedName || '');
    return credential.user;
  };

  const signInWithEmail = async ({ email, password }) => {
    requireConfigured();
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    await ensureUserDocument(credential.user);
    return credential.user;
  };

  const resetPassword = async (email) => {
    requireConfigured();
    await sendPasswordResetEmail(auth, email.trim());
  };

  const updateDisplayName = async (nextName) => {
    requireConfigured();
    if (!auth.currentUser) throw new Error('Not signed in.');
    const trimmed = String(nextName || '').trim();
    if (!trimmed) throw new Error('Nickname cannot be empty.');
    if (trimmed.length > 32) throw new Error('Nickname must be 32 characters or fewer.');

    await updateProfile(auth.currentUser, { displayName: trimmed });
    const userRef = doc(db, 'users', auth.currentUser.uid);
    await setDoc(
      userRef,
      {
        displayName: trimmed,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return trimmed;
  };

  const signOut = async () => {
    if (!auth) return;
    await firebaseSignOut(auth);
  };

  const value = {
    user,
    userProfile,
    loading,
    isFirebaseConfigured,
    signInWithGoogle,
    registerWithEmail,
    signInWithEmail,
    resetPassword,
    updateDisplayName,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}
