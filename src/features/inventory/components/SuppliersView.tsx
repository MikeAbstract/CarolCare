import { uiTokens } from '../../../core/theme/uiTokens'
import { Icon } from '../../../shared/components/Icon'
import type { Product } from '../types/inventory'

interface SuppliersViewProps {
  products: Product[]
  suppliers: string[]
  onSelectSupplier: (supplier: string) => void
}

export function SuppliersView({ products, suppliers, onSelectSupplier }: SuppliersViewProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {suppliers.map(s => (
        <article key={s} className={`${uiTokens.panel} p-5`}>
          <Icon name="users" className="mb-3 text-emerald" />
          <h2 className="text-lg font-bold">{s}</h2>
          <p className="mt-1 text-muted">
            {products.filter(p => p.supplier === s).length} productos asociados
          </p>
          <button
            className="mt-2 flex min-h-11 items-center gap-2 font-bold text-emerald"
            onClick={() => onSelectSupplier(s)}
          >
            Ver productos <Icon name="arrow" size={17} />
          </button>
        </article>
      ))}
    </div>
  )
}
