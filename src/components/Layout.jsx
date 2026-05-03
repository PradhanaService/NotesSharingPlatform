import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import { firebaseEnvReady } from '../firebase/config'
import { supabaseEnvReady } from '../supabase/client'

function Layout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      {!firebaseEnvReady || !supabaseEnvReady ? (
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {!firebaseEnvReady && !supabaseEnvReady
              ? 'Firebase and Supabase environment variables are missing. Add values to `.env` before using authentication, uploads, or downloads.'
              : !firebaseEnvReady
                ? 'Firebase environment variables are missing. Add values to `.env` before using authentication or notes metadata.'
                : 'Supabase environment variables are missing. Add values to `.env` before uploading or downloading note files.'}
          </div>
        </div>
      ) : null}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
