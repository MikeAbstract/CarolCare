import { DEMO_CREDENTIALS, DEMO_USER } from '../constants/authConstants'
import type {
  AuthSession,
  AuthUser,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
} from '../types/auth'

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

export const authMock = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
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
  },

  async register(payload: RegisterPayload): Promise<AuthUser> {
    return buildDemoUser(payload.email)
  },

  async logout(): Promise<void> {
    return
  },

  async listSessions(): Promise<AuthSession[]> {
    return []
  },
}
