import { uiTokens } from '../../core/theme/uiTokens'
import { authRoleLabels, type AuthUser } from '../../features/auth'
import { Icon } from './Icon'

interface ProfileContentProps {
  user: AuthUser
  onLogout: () => void
}

export function ProfileContent({ user, onLogout }: ProfileContentProps) {
  const initials =
    user.initials ||
    user.name
      .split(' ')
      .slice(0, 2)
      .map(n => n[0])
      .join('')
      .toUpperCase()
  const roleLabel = authRoleLabels[user.role] ?? user.role
  const warehouse = user.warehouse || 'Almacén central'

  return (
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#d9ece4] text-base font-bold text-[#19554a]">
          {initials}
        </span>
        <div>
          <p className="text-xl font-bold">{user.name}</p>
          <p className="text-muted">
            {roleLabel} · {warehouse}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid gap-3 rounded-[12px] border border-line bg-[#fafcfb] p-4">
        <div>
          <dt className={uiTokens.muted}>Correo electrónico</dt>
          <dd className="mt-0.5 font-semibold break-all text-ink">{user.email}</dd>
        </div>
        <div>
          <dt className={uiTokens.muted}>Ubicación asignada</dt>
          <dd className="mt-0.5 font-semibold text-ink">{warehouse}</dd>
        </div>
      </dl>

      <p className="mt-4 text-muted">Sesión activa para esta demostración.</p>

      <div className="mt-auto pt-6">
        <button type="button" onClick={onLogout} className={`${uiTokens.control} w-full`}>
          <Icon name="logout" size={17} />
          Cerrar sesión
        </button>
      </div>
    </div>
  )
}
