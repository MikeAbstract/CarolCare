import { uiTokens } from '../../core/theme/uiTokens'
import { authRoleLabels, type AuthSession, type AuthUser } from '../../features/auth'
import { Icon } from './Icon'

interface ProfileContentProps {
  user: AuthUser
  sessions: AuthSession[]
  currentSessionId: string | null
  isLoadingSessions: boolean
  sessionsError: string | null
  isMockMode: boolean
  onLogout: () => void
  onRefreshSessions: () => void
}

const dateFormatter = new Intl.DateTimeFormat('es', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function formatDate(value: string): string {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date)
}

export function ProfileContent({
  user,
  sessions,
  currentSessionId,
  isLoadingSessions,
  sessionsError,
  isMockMode,
  onLogout,
  onRefreshSessions,
}: ProfileContentProps) {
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

      <section className="mt-4 rounded-[12px] border border-line bg-[#fafcfb] p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-bold text-ink">Sesiones de acceso</h3>
          {!isMockMode && (
            <button
              type="button"
              onClick={onRefreshSessions}
              className="text-xs font-bold text-emerald underline underline-offset-2"
            >
              Actualizar
            </button>
          )}
        </div>

        {isMockMode ? (
          <p className="mt-2 text-sm text-muted">Disponibles al conectar el backend.</p>
        ) : isLoadingSessions ? (
          <p className="mt-2 text-sm text-muted">Cargando sesiones...</p>
        ) : sessionsError ? (
          <div className="mt-2 grid gap-2 text-sm text-[#815000]">
            <p role="alert">{sessionsError}</p>
            <button
              type="button"
              onClick={onRefreshSessions}
              className="justify-self-start font-bold underline underline-offset-2"
            >
              Reintentar
            </button>
          </div>
        ) : sessions.length ? (
          <ul className="mt-2 grid gap-2">
            {sessions.map(session => {
              const active = session.isActive && Date.parse(session.expiresAt) > Date.now()
              const isCurrent = session.id === currentSessionId
              return (
                <li
                  key={session.id}
                  className="rounded-[9px] border border-line bg-white px-3 py-2 text-sm"
                >
                  <p className="font-semibold text-ink">
                    {isCurrent ? 'Sesión actual' : 'Otra sesión'} ·{' '}
                    {active ? 'Activa' : 'Cerrada'}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    Inicio: {formatDate(session.createdAt)}
                  </p>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">No hay sesiones de acceso registradas.</p>
        )}
      </section>

      <div className="mt-auto pt-6">
        <button type="button" onClick={onLogout} className={`${uiTokens.control} w-full`}>
          <Icon name="logout" size={17} />
          Cerrar sesión
        </button>
      </div>
    </div>
  )
}
