import { Link } from 'react-router-dom'
import { useAuth } from '../firebase/useAuth'

function NotFoundPage() {
  const { currentUser } = useAuth()

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass-panel max-w-xl p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">404</p>
        <h1 className="mt-3 text-4xl font-extrabold text-slate-900">Page not found</h1>
        <p className="mt-3 text-slate-500">
          The page you are trying to open does not exist or may have been moved.
        </p>
        <Link to={currentUser ? '/' : '/login'} className="btn-primary mt-6">
          Go Back Home
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
