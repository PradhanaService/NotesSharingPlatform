import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BookText, LogIn } from 'lucide-react'
import { firebaseEnvReady } from '../firebase/config'
import { useAuth } from '../firebase/useAuth'
import { validateAuthForm } from '../utils/validators'

const initialForm = {
  email: '',
  password: '',
}

function LoginPage() {
  const [formData, setFormData] = useState(initialForm)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = location.state?.from?.pathname || '/'

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const validationMessage = validateAuthForm(formData, 'login')

    if (validationMessage) {
      setError(validationMessage)
      return
    }

    try {
      setLoading(true)
      setError('')
      await login(formData)
      navigate(redirectTo, { replace: true })
    } catch {
      setError('Login failed. Please check your email and password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.08fr_0.92fr]">
        <section className="glass-panel hidden overflow-hidden p-8 lg:block">
          <div className="rounded-[2rem] bg-slate-900 p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">
              NoteNest
            </p>
            <h1 className="mt-4 text-5xl font-extrabold leading-tight">
              Share smarter study notes across your campus.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Upload subject-wise notes, discover semester-ready resources, and build a
              student-powered library without any backend server.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              'Secure login with Firebase Authentication',
              'Firestore metadata with Supabase file storage',
              'Fast file delivery through Supabase Storage',
            ].map((item) => (
              <div key={item} className="rounded-3xl bg-slate-50 p-5 text-sm font-medium text-slate-600">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel p-6 sm:p-8">
          <div className="mx-auto max-w-md">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <BookText size={28} />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
              Welcome back
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Login to your account</h2>
            <p className="mt-2 text-slate-500">
              Continue browsing, uploading, and managing notes from one student-friendly dashboard.
            </p>

            {!firebaseEnvReady ? (
              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                Firebase is not configured yet. Add your values to `.env` using `.env.example`,
                then refresh this page.
              </div>
            ) : null}

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="field-label" htmlFor="email">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="field-input"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@college.edu"
                />
              </div>

              <div>
                <label className="field-label" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className="field-input"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                />
              </div>

              {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}

              <button type="submit" className="btn-primary w-full gap-2" disabled={loading}>
                <LogIn size={18} />
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <p className="mt-6 text-sm text-slate-500">
              New here?{' '}
              <Link to="/signup" className="font-semibold text-sky-700">
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default LoginPage
