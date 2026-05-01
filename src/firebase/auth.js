import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db, firebaseEnvReady } from './config'

function ensureFirebaseReady() {
  if (!firebaseEnvReady || !auth || !db) {
    throw new Error('Firebase is not configured. Add your environment variables to continue.')
  }
}

export async function signupUser({ name, email, password }) {
  ensureFirebaseReady()
  const credentials = await createUserWithEmailAndPassword(auth, email, password)

  await updateProfile(credentials.user, {
    displayName: name,
  })

  await setDoc(doc(db, 'users', credentials.user.uid), {
    uid: credentials.user.uid,
    name,
    email,
    createdAt: serverTimestamp(),
  })

  return credentials.user
}

export function loginUser({ email, password }) {
  ensureFirebaseReady()
  return signInWithEmailAndPassword(auth, email, password)
}

export function logoutUser() {
  ensureFirebaseReady()
  return signOut(auth)
}
