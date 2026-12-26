import type { AuthUser } from '../../features/auth/types/auth'

const KEYS = {
  ACCESS_TOKEN: 'carolcare_access_token',
  REFRESH_TOKEN: 'carolcare_refresh_token',
  SESSION_ID: 'carolcare_session_id',
  USER: 'carolcare_user',
} as const

export const tokenStorage = {
  getAccessToken(): string | null {
    return localStorage.getItem(KEYS.ACCESS_TOKEN)
  },

  getRefreshToken(): string | null {
    return localStorage.getItem(KEYS.REFRESH_TOKEN)
  },

  getSessionId(): string | null {
    return localStorage.getItem(KEYS.SESSION_ID)
  },

  getUser(): AuthUser | null {
    const raw = localStorage.getItem(KEYS.USER)
    if (!raw) return null
    try {
      return JSON.parse(raw) as AuthUser
    } catch {
      return null
    }
  },

  setSession(params: {
    accessToken: string
    refreshToken: string
    sessionId: string
    user?: AuthUser
  }): void {
    localStorage.setItem(KEYS.ACCESS_TOKEN, params.accessToken)
    localStorage.setItem(KEYS.REFRESH_TOKEN, params.refreshToken)
    localStorage.setItem(KEYS.SESSION_ID, params.sessionId)
    if (params.user) {
      localStorage.setItem(KEYS.USER, JSON.stringify(params.user))
    }
  },

  clear(): void {
    localStorage.removeItem(KEYS.ACCESS_TOKEN)
    localStorage.removeItem(KEYS.REFRESH_TOKEN)
    localStorage.removeItem(KEYS.SESSION_ID)
    localStorage.removeItem(KEYS.USER)
  },
}
