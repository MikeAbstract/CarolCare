import { uiTokens } from '../../../core/theme/uiTokens'
import { Pill } from '../../../shared/components/Pill'
import { units } from '../../../shared/utils/formatters'
import { stages } from '../../traceability'
import { stateStyles } from '../constants/inventoryConstants'
import type { Product } from '../types/inventory'
import { stockState } from '../utils/stockState'

interface ProductDetailContentProps {
  product: Product
  isDeleting?: boolean
  onEdit?: (product: Product) => void
  onDelete?: (id: number) => void
}

export function ProductDetailContent({
  product,
  isDeleting = false,
  onEdit,
  onDelete,
}: ProductDetailContentProps) {
  const details = [
    ['Tipo', product.type],
    ['Clasificación ABC', product.abc],
    ['Etiqueta', `${product.tag} · ${product.code}`],
    ['SKU', `SKU-${String(product.id).padStart(3, '0')}`],
    ['Stock / objetivo', `${units(product.qty)} / ${units(product.optimal)}`],
    ['Modelo', product.model],
    ['Ubicación', product.location],
    ['Etapa', stages[product.stage].name],
  ] as const

  return (
    <div className="p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <h3 className="text-xl font-bold">{product.name}</h3>
        <Pill className={stateStyles[stockState(product)]}>{stockState(product)}</Pill>
      </div>
      <dl className="grid grid-cols-2 gap-4">
        {details.map(([label, val]) => (
          <div key={label}>
            <dt className={uiTokens.muted}>{label}</dt>
            <dd className="mt-1 font-bold break-words">{val}</dd>
          </div>
        ))}
      </dl>
      {(onEdit || onDelete) && (
        <div className="mt-6 flex flex-wrap gap-2">
          {onEdit && (
            <button className={uiTokens.primary} onClick={() => onEdit(product)}>
              Actualizar / registrar movimiento
            </button>
          )}
          {onDelete && (
            <button
              className="min-h-11 rounded-[9px] border border-[#e8b9b3] px-3.5 font-bold text-[#9d352b] hover:bg-[#fff5f3] disabled:opacity-60"
              disabled={isDeleting}
              onClick={() => onDelete(product.id)}
            >
              {isDeleting ? 'Eliminando...' : 'Eliminar producto'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
