import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AuthScreen } from './AuthScreen'

describe('AuthScreen', () => {
  it('registers an operator using the entered name and credentials', async () => {
    const user = userEvent.setup()
    const onLogin = vi.fn().mockResolvedValue(true)
    const onRegister = vi.fn().mockResolvedValue(true)

    render(
      <AuthScreen
        error={null}
        isSubmitting={false}
        onLogin={onLogin}
        onRegister={onRegister}
        onClearError={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    await user.type(screen.getByLabelText('Nombre completo'), 'Ana Morales')
    await user.clear(screen.getByLabelText('Correo electrónico'))
    await user.type(screen.getByLabelText('Correo electrónico'), 'ana@example.com')
    expect(screen.getByLabelText('Contraseña')).toHaveProperty('minLength', 8)
    await user.clear(screen.getByLabelText('Contraseña'))
    await user.type(screen.getByLabelText('Contraseña'), 'StrongPass123!')
    await user.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(onRegister).toHaveBeenCalledWith({
      name: 'Ana Morales',
      email: 'ana@example.com',
      password: 'StrongPass123!',
    })
    expect(onLogin).not.toHaveBeenCalled()
    expect(screen.getByText('Las cuentas nuevas se crean con el rol Operador de inventario.'))
      .toBeTruthy()
  })
})
