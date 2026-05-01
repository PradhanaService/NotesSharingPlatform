import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../firebase/useAuth'

function ProtectedRoute() {
  const { currentUser } = useAuth()
  const location = useLocation()

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export default ProtectedRoute
