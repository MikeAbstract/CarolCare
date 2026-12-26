import { uiTokens } from '../../../core/theme/uiTokens'
import { Icon } from '../../../shared/components/Icon'
import { money, units } from '../../../shared/utils/formatters'
import type { AbcClass, Product } from '../types/inventory'
import { AbcDistributionCard } from './AbcDistributionCard'

interface ReportsViewProps {
  products: Product[]
  totalUnits: number
  totalValue: number
  lowStockCount: number
  selectedAbc: string
  onToggleAbc: (abcClass: AbcClass) => void
  onExportCsv: () => void
}

export function ReportsView({
  products,
  totalUnits,
  totalValue,
  lowStockCount,
  selectedAbc,
  onToggleAbc,
  onExportCsv,
}: ReportsViewProps) {
  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      <section className={`${uiTokens.panel} p-5`}>
        <h2 className="text-lg font-bold">Resumen del almacén</h2>
        <p className="mt-2 text-muted">
          {units(totalUnits)} unidades · {products.length} productos · {lowStockCount} alertas
        </p>
        <p className="mt-2 font-semibold">{money(totalValue)} USD en existencias</p>
        <button className={`${uiTokens.primary} mt-4`} onClick={onExportCsv}>
          <Icon name="download" size={17} /> Descargar CSV
        </button>
      </section>
      <AbcDistributionCard
        products={products}
        selectedAbc={selectedAbc}
        onToggleAbc={onToggleAbc}
      />
    </div>
  )
}
