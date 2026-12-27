import { useCallback, useEffect, useState } from 'react'
import { setUnauthorizedHandler } from '../../../core/api/httpClient'
import { tokenStorage } from '../../../core/auth/tokenStorage'
import { authService } from '../services/authService'
import type { AuthSession, AuthUser, LoginPayload, RegisterPayload } from '../types/auth'

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => tokenStorage.getUser())
  const [sessions, setSessions] = useState<AuthSession[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoadingSessions, setIsLoadingSessions] = useState(false)
  const [sessionsError, setSessionsError] = useState<string | null>(null)
  const [authError, setAuthError] = useState<string | null>(null)

  const clearLocalSession = useCallback(() => {
    tokenStorage.clear()
    setUser(null)
    setSessions([])
    setSessionsError(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(clearLocalSession)
    return () => setUnauthorizedHandler(null)
  }, [clearLocalSession])

  const login = useCallback(async (payload: LoginPayload): Promise<boolean> => {
    setIsSubmitting(true)
    setAuthError(null)

    try {
      const result = await authService.login(payload)
      tokenStorage.setSession({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        sessionId: result.sessionId,
        user: result.user,
      })
      setUser(result.user)
      return true
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo iniciar sesión.'
      setAuthError(message)
      return false
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  const register = useCallback(
    async (payload: RegisterPayload): Promise<boolean> => {
      setIsSubmitting(true)
      setAuthError(null)

      try {
        await authService.register(payload)
        return await login({ email: payload.email, password: payload.password })
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'No se pudo registrar el usuario.'
        setAuthError(message)
        return false
      } finally {
        setIsSubmitting(false)
      }
    },
    [login],
  )

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } catch {
      // Clear local session even if the server session already expired
    } finally {
      clearLocalSession()
    }
  }, [clearLocalSession])

  const loadSessions = useCallback(async () => {
    setIsLoadingSessions(true)
    setSessionsError(null)
    try {
      const data = await authService.listSessions()
      setSessions(data)
    } catch (error) {
      setSessions([])
      setSessionsError(error instanceof Error ? error.message : 'No se pudieron cargar las sesiones.')
    } finally {
      setIsLoadingSessions(false)
    }
  }, [])

  const clearError = useCallback(() => {
    setAuthError(null)
  }, [])

  const canWrite =
    user?.role === 'ADMIN' ||
    user?.role === 'WAREHOUSE_MANAGER' ||
    user?.role === 'Administradora'

  return {
    user,
    isAuthenticated: Boolean(user && tokenStorage.getAccessToken()),
    canWrite,
    currentSessionId: tokenStorage.getSessionId(),
    sessions,
    isSubmitting,
    isLoadingSessions,
    sessionsError,
    authError,
    login,
    register,
    logout,
    loadSessions,
    clearError,
  }
}
