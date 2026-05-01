import { CalendarDays, Download, FileText, GraduationCap, Trash2 } from 'lucide-react'
import { formatFileSize, formatTimestamp } from '../utils/formatters'

function NoteCard({ note, onDelete, deletingId }) {
  const canDelete = typeof onDelete === 'function'
  const isDeleting = deletingId === note.id

  return (
    <article className="glass-panel flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
            <FileText size={14} />
            {note.subject}
          </div>
          <h3 className="text-xl font-bold text-slate-900">{note.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">{note.description}</p>
        </div>
        <div className="rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
          {note.fileExtension}
        </div>
      </div>

      <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            Department
          </p>
          <p className="mt-1 font-semibold text-slate-800">{note.department}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            Semester
          </p>
          <p className="mt-1 font-semibold text-slate-800">{note.semester}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <span className="inline-flex items-center gap-2">
          <GraduationCap size={16} />
          {note.uploaderName || note.uploaderEmail}
        </span>
        <span className="inline-flex items-center gap-2">
          <CalendarDays size={16} />
          {formatTimestamp(note.createdAt)}
        </span>
        <span>{formatFileSize(note.fileSize)}</span>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={note.downloadURL}
          target="_blank"
          rel="noreferrer"
          className="btn-primary gap-2"
        >
          <Download size={18} />
          Download
        </a>

        {canDelete ? (
          <button
            type="button"
            className="btn-secondary gap-2 text-rose-600 hover:border-rose-200 hover:text-rose-700"
            onClick={() => onDelete(note)}
            disabled={isDeleting}
          >
            <Trash2 size={18} />
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        ) : null}
      </div>
    </article>
  )
}

export default NoteCard
