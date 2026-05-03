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
import { db, firebaseEnvReady } from './config'
import { supabase, supabaseEnvReady } from '../supabase/client'

const SUPABASE_BUCKET = import.meta.env.VITE_SUPABASE_BUCKET || 'notes'

function ensureFirebaseReady() {
  if (!firebaseEnvReady || !db) {
    throw new Error('Firebase is not configured. Add your environment variables to continue.')
  }
}

function ensureSupabaseReady() {
  if (!supabaseEnvReady || !supabase) {
    throw new Error('Supabase is not configured. Add your Supabase environment variables to continue.')
  }
}

function buildFilePath(fileName, userId) {
  const safeName = fileName.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9.-]/g, '')
  return `${userId}/${Date.now()}-${safeName}`
}

export async function uploadNote({ file, formData, currentUser }) {
  ensureFirebaseReady()
  ensureSupabaseReady()

  const filePath = buildFilePath(file.name, currentUser.uid)

  const { error: uploadError } = await supabase.storage.from(SUPABASE_BUCKET).upload(filePath, file, {
    cacheControl: '3600',
    contentType: file.type || 'application/octet-stream',
    upsert: false,
  })

  if (uploadError) {
    throw uploadError
  }

  const { data: publicUrlData } = supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(filePath)

  try {
    return await addDoc(collection(db, 'notes'), {
      title: formData.title.trim(),
      subject: formData.subject.trim(),
      semester: formData.semester,
      department: formData.department,
      description: formData.description.trim(),
      downloadURL: publicUrlData.publicUrl,
      storagePath: filePath,
      bucket: SUPABASE_BUCKET,
      fileName: file.name,
      fileType: file.type || 'application/octet-stream',
      fileExtension: file.name.split('.').pop()?.toUpperCase() || 'FILE',
      fileSize: file.size,
      uploaderId: currentUser.uid,
      uploaderName: currentUser.displayName || 'Student',
      uploaderEmail: currentUser.email,
      createdAt: serverTimestamp(),
    })
  } catch (firestoreError) {
    await supabase.storage.from(SUPABASE_BUCKET).remove([filePath])
    throw firestoreError
  }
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
  ensureSupabaseReady()

  const { error: deleteError } = await supabase.storage
    .from(note.bucket || SUPABASE_BUCKET)
    .remove([note.storagePath])

  if (deleteError) {
    throw deleteError
  }

  await deleteDoc(doc(db, 'notes', note.id))
}
