import { uiTokens } from '../../core/theme/uiTokens'
import { Icon } from './Icon'

interface HeaderProps {
  query: string
  showMenu: boolean
  alertsRead: boolean
  unreadAlertsCount: number
  onOpenMenu: () => void
  onQueryChange: (value: string) => void
  onAddProduct?: () => void
  onOpenAlerts: () => void
}

export function Header({
  query,
  showMenu,
  alertsRead,
  unreadAlertsCount,
  onOpenMenu,
  onQueryChange,
  onAddProduct,
  onOpenAlerts,
}: HeaderProps) {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex min-h-[72px] max-w-[1600px] flex-wrap items-center gap-2 px-4 py-2.5 sm:gap-3 sm:px-6 xl:px-8">
        <button
          className={`${uiTokens.control} lg:hidden`}
          aria-label="Abrir navegación"
          aria-expanded={showMenu}
          onClick={onOpenMenu}
        >
          <Icon name="menu" />
        </button>

        <label className="relative order-last min-w-0 flex-[1_0_100%] sm:order-none sm:max-w-[390px] sm:flex-[1_1_220px]">
          <span className="sr-only">Buscar por SKU, nombre o código QR</span>
          <Icon
            name="search"
            size={19}
            className="pointer-events-none absolute top-3 left-3 text-muted"
          />
          <input
            type="search"
            placeholder="Buscar por SKU, nombre o código QR..."
            value={query}
            onChange={e => onQueryChange(e.target.value)}
            className={`${uiTokens.field} bg-[#f5f8f7] pl-10 placeholder:text-muted`}
          />
        </label>

        <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">
          {onAddProduct && (
            <button onClick={onAddProduct} className={uiTokens.primary}>
              <Icon name="plus" size={19} />
              <span className="sm:hidden">Registrar</span>
              <span className="hidden sm:inline">Registrar producto / movimiento</span>
            </button>
          )}
          <button
            className={`${uiTokens.control} relative w-11 px-0`}
            aria-label={
              alertsRead ? 'Notificaciones' : `Notificaciones: ${unreadAlertsCount} alertas`
            }
            onClick={onOpenAlerts}
          >
            <Icon name="bell" size={19} />
            {!alertsRead && (
              <span className="absolute top-2 right-2 size-2 rounded-full border border-white bg-[#e09a1d]" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
