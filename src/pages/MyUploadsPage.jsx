import { useEffect, useState } from 'react'
import EmptyState from '../components/EmptyState'
import LoadingSpinner from '../components/LoadingSpinner'
import NoteCard from '../components/NoteCard'
import { useAuth } from '../firebase/useAuth'
import { deleteNote, subscribeToUserNotes } from '../firebase/notes'

function MyUploadsPage() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState('')
  const { currentUser } = useAuth()

  useEffect(() => {
    const unsubscribe = subscribeToUserNotes(
      currentUser.uid,
      (notesData) => {
        setNotes(notesData)
        setLoading(false)
      },
      () => {
        setError('Unable to load your uploads. Check Firestore rules and your Supabase setup.')
        setLoading(false)
      },
    )

    return unsubscribe
  }, [currentUser.uid])

  async function handleDelete(note) {
    const confirmed = window.confirm(`Delete "${note.title}" from your uploads?`)
    if (!confirmed) return

    try {
      setDeletingId(note.id)
      setError('')
      await deleteNote(note)
      setNotes((currentNotes) => currentNotes.filter((currentNote) => currentNote.id !== note.id))
    } catch (deleteError) {
      const errorCode = deleteError?.code ? `${deleteError.code}: ` : ''
      const errorMessage =
        deleteError?.message || 'Please verify Firestore rules and your Supabase setup.'
      setError(`Delete failed. ${errorCode}${errorMessage}`)
    } finally {
      setDeletingId('')
    }
  }

  return (
    <div className="space-y-8">
      <section className="glass-panel p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.34em] text-sky-600">
          Personal uploads
        </p>
        <h1 className="mt-3 text-4xl font-extrabold text-slate-900">Manage your shared notes</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-500">
          Review every file you have uploaded, keep the library up to date, and remove outdated
          resources whenever needed.
        </p>
      </section>

      {loading ? <LoadingSpinner label="Loading your uploads..." /> : null}
      {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">{error}</p> : null}

      {!loading && !error && notes.length === 0 ? (
        <EmptyState
          title="You have not uploaded any notes yet"
          description="Upload your first PDF or DOC file to start contributing to the student note library."
        />
      ) : null}

      {!loading && notes.length > 0 ? (
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={handleDelete}
              deletingId={deletingId}
            />
          ))}
        </section>
      ) : null}
    </div>
  )
}

export default MyUploadsPage
