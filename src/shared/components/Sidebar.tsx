import { authRoleLabels, type AuthUser } from '../../features/auth'
import { navItems } from '../constants/navigation'
import { Icon } from './Icon'

interface SidebarProps {
  user: AuthUser
  view: number
  showMenu: boolean
  onCloseMenu: () => void
  onNavigate: (index: number) => void
  onOpenProfile: () => void
  onLogout: () => void
}

export function Sidebar({
  user,
  view,
  showMenu,
  onCloseMenu,
  onNavigate,
  onOpenProfile,
  onLogout,
}: SidebarProps) {
  return (
    <>
      {showMenu && (
        <button
          aria-label="Cerrar navegación"
          onClick={onCloseMenu}
          className="fixed inset-0 z-30 bg-[#102d28]/50 lg:hidden"
        />
      )}
      <aside
        aria-label="Barra lateral"
        inert={!showMenu ? undefined : false}
        className={`fixed inset-y-0 left-0 z-40 flex w-[232px] flex-col bg-[#0b3b36] px-4 text-white transition-transform ${
          showMenu ? 'translate-x-0' : 'invisible -translate-x-full lg:visible lg:translate-x-0'
        }`}
      >
        <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-white/15 px-2">
          <div className="grid size-10 place-items-center rounded-xl bg-[#f5a623] text-[#173a31]">
            <Icon name="logo" size={24} />
          </div>
          <div>
            <div className="text-[23px] leading-none font-extrabold tracking-[-.045em]">
              CarolCare<span className="text-[#f5a623]">.</span>
            </div>
            <div className="mt-1 text-xs font-medium text-[#c2d9d3]">Inventario inteligente</div>
          </div>
        </div>

        <nav aria-label="Navegación principal" className="flex-1 overflow-y-auto py-6">
          <p className="mb-3 px-3 text-xs font-bold tracking-[.14em] text-[#b4d0c8]">
            ESPACIO DE TRABAJO
          </p>
          <div className="grid gap-1">
            {navItems.map(([label, icon], i) => (
              <button
                key={label}
                aria-current={view === i ? 'page' : undefined}
                onClick={() => onNavigate(i)}
                className={`relative flex min-h-11 w-full items-center gap-3 rounded-[9px] px-3 text-left font-semibold ${
                  view === i
                    ? 'bg-[#1b6b5c] text-white'
                    : 'text-[#d4e6e0] hover:bg-white/10'
                }`}
              >
                <Icon name={icon} size={18} />
                {label}
                {view === i && (
                  <span className="absolute right-3 size-1.5 rounded-full bg-[#f5a623]" />
                )}
              </button>
            ))}
          </div>
        </nav>

        <div className="pb-4">
          <div className="mb-4 flex items-center gap-2 rounded-[9px] border border-white/15 bg-white/5 px-3 py-2.5 text-[#d4e6e0]">
            <span className="size-2 rounded-full bg-[#72cf9e]" />{' '}
            {user.warehouse || 'Almacén central'}
          </div>
          <button
            onClick={onOpenProfile}
            className="flex min-h-14 w-full items-center gap-2.5 rounded-[9px] border-t border-white/15 pt-2 text-left hover:bg-white/10"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#d9ece4] font-bold text-[#19554a]">
              {user.initials ||
                user.name
                  .split(' ')
                  .slice(0, 2)
                  .map(n => n[0])
                  .join('')
                  .toUpperCase()}
            </span>
            <span className="min-w-0 flex-1">
              <strong className="block truncate">{user.name}</strong>
              <span className="block truncate text-[#c2d9d3]">
                {authRoleLabels[user.role] ?? user.role}
              </span>
            </span>
            <Icon name="down" size={15} />
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="mt-2 flex min-h-11 w-full items-center gap-2.5 rounded-[9px] border border-white/15 px-3 font-semibold text-[#d4e6e0] hover:bg-white/10 hover:text-white"
          >
            <Icon name="logout" size={17} />
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  )
}
