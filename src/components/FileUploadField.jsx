import { FileText, UploadCloud } from 'lucide-react'

function FileUploadField({ file, onChange, error }) {
  return (
    <div>
      <label className="field-label" htmlFor="note-file">
        File Upload
      </label>
      <label
        htmlFor="note-file"
        className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed px-6 py-10 text-center transition ${
          error
            ? 'border-rose-300 bg-rose-50'
            : 'border-sky-200 bg-sky-50/70 hover:border-sky-300 hover:bg-sky-50'
        }`}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-sky-600 shadow-sm">
          {file ? <FileText size={28} /> : <UploadCloud size={28} />}
        </div>
        <p className="mt-4 text-lg font-bold text-slate-900">
          {file ? file.name : 'Drop your note here or click to browse'}
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Accepted formats: PDF, DOC, DOCX. Recommended size below 15 MB.
        </p>
        {file ? (
          <p className="mt-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-sky-700">
            {(file.size / (1024 * 1024)).toFixed(2)} MB selected
          </p>
        ) : null}
      </label>

      <input
        id="note-file"
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={onChange}
      />

      {error ? <p className="mt-2 text-sm font-medium text-rose-600">{error}</p> : null}
    </div>
  )
}

export default FileUploadField
