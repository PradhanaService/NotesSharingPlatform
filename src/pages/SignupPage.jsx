import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { firebaseEnvReady } from '../firebase/config'
import { useAuth } from '../firebase/useAuth'
import { validateAuthForm } from '../utils/validators'

const initialForm = {
  name: '',
  email: '',
  password: '',
}

function SignupPage() {
  const [formData, setFormData] = useState(initialForm)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const validationMessage = validateAuthForm(formData, 'signup')

    if (validationMessage) {
      setError(validationMessage)
      return
    }

    try {
      setLoading(true)
      setError('')
      await signup(formData)
      navigate('/', { replace: true })
    } catch {
      setError('Signup failed. Try using a different email address.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <section className="glass-panel p-6 sm:p-8">
          <div className="mx-auto max-w-md">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <UserPlus size={28} />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
              Join the community
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Create your account</h1>
            <p className="mt-2 text-slate-500">
              Build a note-sharing space where students help each other prepare faster.
            </p>

            {!firebaseEnvReady ? (
              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                Firebase is not configured yet. Add your values to `.env` using `.env.example`,
                then refresh this page.
              </div>
            ) : null}

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="field-label" htmlFor="name">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="field-input"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
              </div>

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
                  placeholder="Minimum 6 characters"
                />
              </div>

              {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}

              <button type="submit" className="btn-primary w-full" disabled={loading}>
                {loading ? 'Creating account...' : 'Sign Up'}
              </button>
            </form>

            <p className="mt-6 text-sm text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-sky-700">
                Login here
              </Link>
            </p>
          </div>
        </section>

        <section className="glass-panel hidden overflow-hidden p-8 lg:block">
          <div className="rounded-[2rem] bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-400 p-8 text-white shadow-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/75">
              Built for college review
            </p>
            <h2 className="mt-4 text-5xl font-extrabold leading-tight">
              Clean architecture. Firebase only. Easy to explain.
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-white/90">
              Authentication handles access, Firestore stores note metadata, Storage saves the
              files, and Hosting deploys the full frontend.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {[
              'Protected routes prevent unauthenticated access.',
              'Students can search and filter the complete note library.',
              'Owners can manage and delete their uploads safely.',
            ].map((point) => (
              <div key={point} className="rounded-3xl bg-slate-50 p-5 text-sm font-medium text-slate-600">
                {point}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default SignupPage
