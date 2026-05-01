import { BookOpenText, LogOut, Upload, UserCircle2 } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../firebase/useAuth'

const navItems = [
  { to: '/', label: 'Browse Notes' },
  { to: '/upload', label: 'Upload Notes' },
  { to: '/my-uploads', label: 'My Uploads' },
]

function Navbar() {
  const { currentUser, logout } = useAuth()

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg shadow-sky-100">
            <BookOpenText size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-600">
              Student Space
            </p>
            <h1 className="text-xl font-extrabold text-slate-900">NoteNest</h1>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-lg shadow-sky-100'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
            <UserCircle2 className="text-sky-600" size={22} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {currentUser?.displayName || currentUser?.email}
              </p>
              <p className="truncate text-xs text-slate-500">{currentUser?.email}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Link to="/upload" className="btn-secondary gap-2 px-4 py-3">
              <Upload size={18} />
              Upload
            </Link>
            <button type="button" className="btn-primary gap-2 px-4 py-3" onClick={logout}>
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
