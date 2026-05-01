import { acceptedFileTypes, maxFileSizeBytes } from './constants'

export function validateNoteForm(formData, file) {
  if (!formData.title.trim()) return 'Title is required.'
  if (!formData.subject.trim()) return 'Subject is required.'
  if (!formData.semester) return 'Semester is required.'
  if (!formData.department) return 'Department is required.'
  if (!formData.description.trim()) return 'Description is required.'
  if (!file) return 'Please choose a note file.'
  if (!acceptedFileTypes.includes(file.type)) return 'Only PDF, DOC, and DOCX files are allowed.'
  if (file.size > maxFileSizeBytes) return 'File size must be below 15 MB.'

  return ''
}

export function validateAuthForm({ name, email, password }, mode) {
  if (mode === 'signup' && !name.trim()) return 'Full name is required.'
  if (!email.trim()) return 'Email is required.'
  if (!/^\S+@\S+\.\S+$/.test(email)) return 'Enter a valid email address.'
  if (!password) return 'Password is required.'
  if (password.length < 6) return 'Password must be at least 6 characters.'

  return ''
}
