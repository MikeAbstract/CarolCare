import { uiTokens } from '../../../core/theme/uiTokens'
import { Icon } from '../../../shared/components/Icon'
import { Pill } from '../../../shared/components/Pill'
import type { AbcClass, Product } from '../types/inventory'
import { AbcDistributionCard } from './AbcDistributionCard'

interface InventoryModelsViewProps {
  products: Product[]
  selectedAbc: string
  onToggleAbc: (abcClass: AbcClass) => void
}

const modelDescriptions = [
  [
    'EOQ',
    'Cantidad económica de pedido',
    'Utiliza un punto óptimo de stock como referencia para planificar la reposición.',
  ],
  [
    'JIT',
    'Just-in-Time',
    'Repón en función de la demanda y evita acumular existencias innecesarias.',
  ],
] as const

export function InventoryModelsView({
  products,
  selectedAbc,
  onToggleAbc,
}: InventoryModelsViewProps) {
  return (
    <div className="grid items-start gap-5 md:grid-cols-3">
      {modelDescriptions.map(([key, title, desc]) => (
        <article key={key} className={`${uiTokens.panel} p-5`}>
          <Icon name="layers" className="mb-3 text-emerald" />
          <h2 className="text-lg font-bold">{title}</h2>
          <p className="my-2 text-muted">{desc}</p>
          <Pill className="bg-[#e5f3eb] text-emerald">
            {products.filter(p => p.model === key).length} productos · {key}
          </Pill>
        </article>
      ))}
      <AbcDistributionCard
        products={products}
        selectedAbc={selectedAbc}
        onToggleAbc={onToggleAbc}
      />
    </div>
  )
}
