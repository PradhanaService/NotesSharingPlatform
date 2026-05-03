import { createContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import { loginUser, logoutUser, signupUser } from './auth'
import { auth, firebaseEnvReady } from './config'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(firebaseEnvReady && Boolean(auth))
  const navigate = useNavigate()

  useEffect(() => {
    if (!firebaseEnvReady || !auth) {
      return () => {}
    }

    const timeoutId = window.setTimeout(() => {
      setAuthLoading(false)
    }, 4000)

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      window.clearTimeout(timeoutId)
      setCurrentUser(user)
      setAuthLoading(false)
    })

    return () => {
      window.clearTimeout(timeoutId)
      unsubscribe()
    }
  }, [])

  const value = {
    currentUser,
    authLoading,
    signup: signupUser,
    login: loginUser,
    logout: async () => {
      await logoutUser()
      navigate('/login')
    },
  }

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <LoadingSpinner label="Checking your session..." />
      </div>
    )
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export { AuthContext }
