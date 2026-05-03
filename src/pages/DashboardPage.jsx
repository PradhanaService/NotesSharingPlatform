import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import LoadingSpinner from '../components/LoadingSpinner'
import NoteCard from '../components/NoteCard'
import NotesFilters from '../components/NotesFilters'
import StatsStrip from '../components/StatsStrip'
import { subscribeToNotes } from '../firebase/notes'

const initialFilters = {
  search: '',
  semester: '',
  department: '',
}

function DashboardPage() {
  const [notes, setNotes] = useState([])
  const [filters, setFilters] = useState(initialFilters)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = subscribeToNotes(
      (notesData) => {
        setNotes(notesData)
        setLoading(false)
      },
      () => {
        setError('Unable to load notes right now. Please check your Firebase setup.')
        setLoading(false)
      },
    )

    return unsubscribe
  }, [])

  function handleFiltersChange(event) {
    if (event.target.name === 'reset') {
      setFilters(initialFilters)
      return
    }

    const { name, value } = event.target
    setFilters((current) => ({ ...current, [name]: value }))
  }

  const searchTerm = filters.search.trim().toLowerCase()

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      !searchTerm ||
      note.title?.toLowerCase().includes(searchTerm) ||
      note.subject?.toLowerCase().includes(searchTerm)
    const matchesSemester = !filters.semester || note.semester === filters.semester
    const matchesDepartment = !filters.department || note.department === filters.department

    return matchesSearch && matchesSemester && matchesDepartment
  })

  const stats = [
    {
      label: 'Shared Notes',
      value: notes.length,
      caption: 'A growing academic library uploaded by students.',
      icon: 'notes',
    },
    {
      label: 'Search Results',
      value: filteredNotes.length,
      caption: 'Notes matching your current search and filters.',
      icon: 'uploads',
    },
    {
      label: 'Departments',
      value: new Set(notes.map((note) => note.department)).size,
      caption: 'Departments contributing resources on the platform.',
      icon: 'departments',
    },
  ]

  return (
    <div className="space-y-8">
      <section className="glass-panel overflow-hidden p-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.34em] text-sky-600">
              Student note sharing platform
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
              Organize, discover, and download academic notes in one Firebase-powered workspace.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-500">
              Browse all uploaded resources, search by title or subject, and quickly filter by
              semester and department.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/upload" className="btn-primary">
                Upload a New Note
              </Link>
              <Link to="/my-uploads" className="btn-secondary">
                Manage My Uploads
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: 'Cloud Library', body: 'Latest uploads are indexed in Firestore and stored as files in Supabase.' },
              { title: 'Secure Access', body: 'Only authenticated students can access protected pages.' },
              { title: 'Cloud Files', body: 'Notes are stored safely in Supabase Storage.' },
              { title: 'Ready for Hosting', body: 'Deploy the same frontend directly to Firebase Hosting.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-slate-50 p-5">
                <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsStrip stats={stats} />
      <NotesFilters
        filters={filters}
        onChange={handleFiltersChange}
        totalNotes={notes.length}
        filteredNotes={filteredNotes.length}
      />

      {loading ? <LoadingSpinner label="Fetching the latest notes..." /> : null}
      {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">{error}</p> : null}

      {!loading && !error && filteredNotes.length === 0 ? (
        <EmptyState
          title={notes.length === 0 ? 'No notes uploaded yet' : 'No notes match your filters'}
          description={
            notes.length === 0
              ? 'Start the library by uploading your first class note, assignment solution, or revision PDF.'
              : 'Try a broader search term or reset filters to explore more shared resources.'
          }
          action={<Link to="/upload" className="btn-primary">Upload the First Note</Link>}
        />
      ) : null}

      {!loading && !error && filteredNotes.length > 0 ? (
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </section>
      ) : null}
    </div>
  )
}

export default DashboardPage
