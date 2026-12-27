import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { AuthSession, AuthUser } from '../../features/auth'
import { ProfileContent } from './ProfileContent'

const user: AuthUser = {
  id: 'user-1',
  name: 'Ana Morales',
  email: 'ana@example.com',
  role: 'ADMIN',
}

const session: AuthSession = {
  id: 'session-1',
  userId: 'user-1',
  isActive: true,
  expiresAt: '2099-01-01T00:00:00.000Z',
  createdAt: '2026-12-26T12:00:00.000Z',
}

describe('ProfileContent', () => {
  it('shows the current session returned by the API and can refresh the list', () => {
    const onRefreshSessions = vi.fn()
    render(
      <ProfileContent
        user={user}
        sessions={[session]}
        currentSessionId="session-1"
        isLoadingSessions={false}
        sessionsError={null}
        isMockMode={false}
        onLogout={vi.fn()}
        onRefreshSessions={onRefreshSessions}
      />,
    )

    expect(screen.getByText('Sesión actual · Activa')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Actualizar' }))
    expect(onRefreshSessions).toHaveBeenCalledOnce()
  })
})
