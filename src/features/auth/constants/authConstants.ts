import type { AuthUser } from '../types/auth'

export const DEMO_CREDENTIALS = {
  email: 'ana.morales@carolcare.com',
  password: 'carolcare123',
} as const

export const DEMO_USER: AuthUser = {
  id: 'demo-user-1',
  name: 'Ana Morales',
  email: DEMO_CREDENTIALS.email,
  role: 'Administradora',
  initials: 'AM',
  warehouse: 'Almacén central',
  isActive: true,
}

export const authRoleLabels: Record<string, string> = {
  ADMIN: 'Administradora',
  WAREHOUSE_MANAGER: 'Jefa de almacén',
  OPERATOR: 'Operador de inventario',
  VIEWER: 'Solo lectura',
}
