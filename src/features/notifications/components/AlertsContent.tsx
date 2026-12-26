import { uiTokens } from '../../../core/theme/uiTokens'
import { Icon } from '../../../shared/components/Icon'
import { units } from '../../../shared/utils/formatters'
import type { Product } from '../../inventory'

interface AlertsContentProps {
  lowStockProducts: Product[]
  onSelectProduct: (product: Product) => void
  onViewSensors: () => void
}

export function AlertsContent({
  lowStockProducts,
  onSelectProduct,
  onViewSensors,
}: AlertsContentProps) {
  return (
    <div className="grid gap-3 p-5 sm:p-6">
      {lowStockProducts.map(p => (
        <button
          key={p.id}
          onClick={() => onSelectProduct(p)}
          className={`${uiTokens.control} justify-start py-2 text-left`}
        >
          <Icon name="alert" className="text-[#845100]" />
          <span>
            <strong className="block">{p.name} · Stock bajo</strong>
            <span className={uiTokens.muted}>
              {units(p.qty)} unidades disponibles · objetivo {units(p.optimal)}
            </span>
          </span>
        </button>
      ))}
      <button className={`${uiTokens.control} justify-start py-2 text-left`} onClick={onViewSensors}>
        <Icon name="radio" className="text-emerald" />
        <span>
          <strong className="block">Lector RFID sin conexión</strong>
          <span className={uiTokens.muted}>1 de 4 lectores no está disponible.</span>
        </span>
      </button>
    </div>
  )
}
