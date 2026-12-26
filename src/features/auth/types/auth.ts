export type UserRole = 'ADMIN' | 'WAREHOUSE_MANAGER' | 'OPERATOR' | 'VIEWER'

export interface AuthUser {
  id: string
  name: string
  email: string
  role: UserRole | string
  initials?: string
  warehouse?: string
  isActive?: boolean
  createdAt?: string
}

export interface AuthSession {
  id: string
  userId: string
  isActive: boolean
  expiresAt: string
  createdAt: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  role?: UserRole
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  sessionId: string
  user: AuthUser
}

export interface RefreshResponse {
  accessToken: string
  refreshToken: string
  sessionId: string
}
