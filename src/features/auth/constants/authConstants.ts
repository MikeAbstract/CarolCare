import type { AuthUser } from '../types/auth'

export const AUTH_STORAGE_KEY = 'carolcare_auth_user'

export const DEMO_CREDENTIALS = {
  email: 'ana.morales@carolcare.com',
  password: 'carolcare123',
} as const

export const DEMO_USER: AuthUser = {
  name: 'Ana Morales',
  email: DEMO_CREDENTIALS.email,
  role: 'Administradora',
  initials: 'AM',
  warehouse: 'Almacén central',
}
