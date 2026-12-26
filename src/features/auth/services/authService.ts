import {
  extractApiError,
  httpClient,
  unwrapApiResponse,
} from '../../../core/api/httpClient'
import type { ApiResponse } from '../../../core/api/types'
import { DEMO_CREDENTIALS, DEMO_USER } from '../constants/authConstants'
import type {
  AuthSession,
  AuthUser,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
} from '../types/auth'

const USE_MOCK_AUTH = import.meta.env.VITE_USE_MOCK_AUTH !== 'false'

function buildDemoUser(email: string): AuthUser {
  const normalized = email.trim().toLowerCase()
  if (normalized === DEMO_CREDENTIALS.email) {
    return DEMO_USER
  }

  const localPart = normalized.split('@')[0] || 'usuario'
  const words = localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))

  const name = words.join(' ') || 'Usuario CarolCare'
  const initials =
    words
      .slice(0, 2)
      .map(w => w.charAt(0))
      .join('')
      .toUpperCase() || 'UC'

  return {
    id: `demo-${normalized}`,
    name,
    email: normalized,
    role: 'OPERATOR',
    initials,
    warehouse: 'Almacén central',
    isActive: true,
  }
}

export const authService = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    if (USE_MOCK_AUTH) {
      const cleanEmail = payload.email.trim()
      if (!cleanEmail || !cleanEmail.includes('@')) {
        throw new Error('Ingresa un correo electrónico válido.')
      }
      if (payload.password.trim().length < 4) {
        throw new Error('La contraseña debe tener al menos 4 caracteres.')
      }

      return {
        accessToken: 'demo-access-token',
        refreshToken: 'demo-refresh-token',
        sessionId: 'demo-session-1',
        user: buildDemoUser(cleanEmail),
      }
    }

    try {
      const { data } = await httpClient.post<ApiResponse<LoginResponse>>('/auth/login', payload)
      return unwrapApiResponse(data)
    } catch (error) {
      throw extractApiError(error)
    }
  },

  async register(payload: RegisterPayload): Promise<AuthUser> {
    if (USE_MOCK_AUTH) {
      return buildDemoUser(payload.email)
    }

    try {
      const { data } = await httpClient.post<ApiResponse<{ user: AuthUser }>>(
        '/auth/register',
        payload,
      )
      return unwrapApiResponse(data).user
    } catch (error) {
      throw extractApiError(error)
    }
  },

  async logout(): Promise<void> {
    if (USE_MOCK_AUTH) return

    try {
      await httpClient.post<ApiResponse<{ message: string }>>('/auth/logout')
    } catch (error) {
      throw extractApiError(error)
    }
  },

  async listSessions(): Promise<AuthSession[]> {
    if (USE_MOCK_AUTH) return []

    try {
      const { data } = await httpClient.get<ApiResponse<{ sessions: AuthSession[] }>>(
        '/auth/sessions',
      )
      return unwrapApiResponse(data).sessions
    } catch (error) {
      throw extractApiError(error)
    }
  },
}
