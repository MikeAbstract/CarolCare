import { AUTH_STORAGE_KEY, DEMO_CREDENTIALS, DEMO_USER } from '../constants/authConstants'
import type { AuthUser, LoginCredentials } from '../types/auth'

function buildUserFromEmail(email: string): AuthUser {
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
    name,
    email: normalized,
    role: 'Operador de inventario',
    initials,
    warehouse: 'Almacén central',
  }
}

export const authService = {
  getStoredUser(): AuthUser | null {
    try {
      const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
      if (!raw) return null
      return JSON.parse(raw) as AuthUser
    } catch {
      return null
    }
  },

  login({ email, password }: LoginCredentials): AuthUser {
    const cleanEmail = email.trim()
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new Error('Ingresa un correo electrónico válido.')
    }
    if (password.trim().length < 4) {
      throw new Error('La contraseña debe tener al menos 4 caracteres.')
    }

    const user = buildUserFromEmail(cleanEmail)
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    return user
  },

  logout(): void {
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
  },
}
