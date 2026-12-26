export interface AuthUser {
  name: string
  email: string
  role: string
  initials: string
  warehouse: string
}

export interface LoginCredentials {
  email: string
  password: string
}
