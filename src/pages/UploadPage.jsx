import { useState } from 'react'
import { UploadCloud } from 'lucide-react'
import FileUploadField from '../components/FileUploadField'
import { useAuth } from '../firebase/useAuth'
import { uploadNote } from '../firebase/notes'
import { departments, semesters } from '../utils/constants'
import { validateNoteForm } from '../utils/validators'

const initialForm = {
  title: '',
  subject: '',
  semester: '',
  department: '',
  description: '',
}

function UploadPage() {
  const [formData, setFormData] = useState(initialForm)
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const { currentUser } = useAuth()

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  function handleFileChange(event) {
    const selectedFile = event.target.files?.[0] || null
    setFile(selectedFile)
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const validationMessage = validateNoteForm(formData, file)

    if (validationMessage) {
      setError(validationMessage)
      setSuccess('')
      return
    }

    try {
      setLoading(true)
      setError('')
      setSuccess('')
      await uploadNote({ file, formData, currentUser })
      setFormData(initialForm)
      setFile(null)
      setSuccess('Note uploaded successfully. It is now visible in the notes library.')
      const fileInput = document.getElementById('note-file')
      if (fileInput) {
        fileInput.value = ''
      }
    } catch (uploadError) {
      const errorCode = uploadError?.code ? `${uploadError.code}: ` : ''
      const errorMessage =
        uploadError?.message || 'Please verify your Firestore rules and Supabase configuration.'
      setError(`Upload failed. ${errorCode}${errorMessage}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <section className="glass-panel p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.34em] text-sky-600">
          Upload study material
        </p>
        <h1 className="mt-3 text-4xl font-extrabold text-slate-900">Add a new note to the library</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-500">
          Share clean and useful notes so your classmates can prepare faster. Every upload stores
          the file in Supabase Storage and metadata in Firebase Firestore.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="glass-panel p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="title">
              Title
            </label>
            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="field-input"
              placeholder="Data Structures Unit 3 Notes"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="subject">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="field-input"
              placeholder="Data Structures"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="semester">
              Semester
            </label>
            <select
              id="semester"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="field-input"
            >
              <option value="">Select semester</option>
              {semesters.map((semester) => (
                <option key={semester} value={semester}>
                  {semester}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="field-label" htmlFor="department">
              Department
            </label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="field-input"
            >
              <option value="">Select department</option>
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6">
          <label className="field-label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            className="field-input resize-none"
            placeholder="Explain what this note contains, which unit it covers, and why it is useful."
          />
        </div>

        <div className="mt-6">
          <FileUploadField file={file} onChange={handleFileChange} error={error && !file ? error : ''} />
        </div>

        {error ? <p className="mt-5 text-sm font-medium text-rose-600">{error}</p> : null}
        {success ? <p className="mt-5 text-sm font-medium text-emerald-600">{success}</p> : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="submit" className="btn-primary gap-2" disabled={loading}>
            <UploadCloud size={18} />
            {loading ? 'Uploading...' : 'Upload Note'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setFormData(initialForm)
              setFile(null)
              setError('')
              setSuccess('')
              const fileInput = document.getElementById('note-file')
              if (fileInput) {
                fileInput.value = ''
              }
            }}
          >
            Reset Form
          </button>
        </div>
      </form>
    </div>
  )
}

export default UploadPage
