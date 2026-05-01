import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore'
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { db, firebaseEnvReady, storage } from './config'

function ensureFirebaseReady() {
  if (!firebaseEnvReady || !db || !storage) {
    throw new Error('Firebase is not configured. Add your environment variables to continue.')
  }
}

function buildStoragePath(fileName, userId) {
  const safeName = fileName.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9.-]/g, '')
  return `notes/${userId}/${Date.now()}-${safeName}`
}

export async function uploadNote({ file, formData, currentUser }) {
  ensureFirebaseReady()
  const storagePath = buildStoragePath(file.name, currentUser.uid)
  const storageRef = ref(storage, storagePath)

  await uploadBytes(storageRef, file)
  const downloadURL = await getDownloadURL(storageRef)

  return addDoc(collection(db, 'notes'), {
    title: formData.title.trim(),
    subject: formData.subject.trim(),
    semester: formData.semester,
    department: formData.department,
    description: formData.description.trim(),
    downloadURL,
    storagePath,
    fileName: file.name,
    fileType: file.type || 'application/octet-stream',
    fileExtension: file.name.split('.').pop()?.toUpperCase() || 'FILE',
    fileSize: file.size,
    uploaderId: currentUser.uid,
    uploaderName: currentUser.displayName || 'Student',
    uploaderEmail: currentUser.email,
    createdAt: serverTimestamp(),
  })
}

export function subscribeToNotes(callback, onError) {
  if (!firebaseEnvReady || !db) {
    callback([])
    onError?.(new Error('Firebase is not configured.'))
    return () => {}
  }

  const notesQuery = query(collection(db, 'notes'), orderBy('createdAt', 'desc'))
  return onSnapshot(
    notesQuery,
    (snapshot) => {
      callback(snapshot.docs.map((docItem) => ({ id: docItem.id, ...docItem.data() })))
    },
    onError,
  )
}

export function subscribeToUserNotes(userId, callback, onError) {
  if (!firebaseEnvReady || !db) {
    callback([])
    onError?.(new Error('Firebase is not configured.'))
    return () => {}
  }

  const notesQuery = query(
    collection(db, 'notes'),
    where('uploaderId', '==', userId),
    orderBy('createdAt', 'desc'),
  )

  return onSnapshot(
    notesQuery,
    (snapshot) => {
      callback(snapshot.docs.map((docItem) => ({ id: docItem.id, ...docItem.data() })))
    },
    onError,
  )
}

export async function deleteNote(note) {
  ensureFirebaseReady()
  await deleteObject(ref(storage, note.storagePath))
  await deleteDoc(doc(db, 'notes', note.id))
}
