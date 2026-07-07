import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { authApi, setAuthToken } from './api';

export type FirebaseUser = FirebaseAuthTypes.User;

/**
 * Sign in with email and password using Firebase Auth.
 * Sends the ID token to the backend to sync user profile.
 */
export async function signIn(email: string, password: string): Promise<FirebaseUser> {
  const cred = await auth().signInWithEmailAndPassword(email, password);
  const idToken = await cred.user.getIdToken();
  setAuthToken(idToken);
  await authApi.login(idToken);
  return cred.user;
}

/**
 * Sign up with email and password.
 */
export async function signUp(
  email: string,
  password: string,
  displayName: string
): Promise<FirebaseUser> {
  const cred = await auth().createUserWithEmailAndPassword(email, password);
  await cred.user.updateProfile({ displayName });
  const idToken = await cred.user.getIdToken();
  setAuthToken(idToken);
  await authApi.login(idToken);
  return cred.user;
}

/**
 * Sign out.
 */
export async function signOutUser(): Promise<void> {
  await authApi.logout();
  setAuthToken(null);
  await auth().signOut();
}

/**
 * Listen to auth state changes.
 */
export function onAuthStateChange(
  callback: (user: FirebaseUser | null) => void
): () => void {
  return auth().onAuthStateChanged(async (user) => {
    if (user) {
      const token = await user.getIdToken();
      setAuthToken(token);
    } else {
      setAuthToken(null);
    }
    callback(user);
  });
}

/**
 * Get the current user.
 */
export function getCurrentUser(): FirebaseUser | null {
  return auth().currentUser;
}
