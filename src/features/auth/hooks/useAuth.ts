import { useState } from 'react'
import { authService } from '../services/authService'
import type { AuthUser, LoginCredentials } from '../types/auth'

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => authService.getStoredUser())
  const [error, setError] = useState('')

  const login = (credentials: LoginCredentials): boolean => {
    try {
      const authenticatedUser = authService.login(credentials)
      setUser(authenticatedUser)
      setError('')
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión.')
      return false
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    setError('')
  }

  const clearError = () => {
    if (error) setError('')
  }

  return {
    user,
    error,
    login,
    logout,
    clearError,
  }
}
