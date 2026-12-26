import { uiTokens } from '../../../core/theme/uiTokens'
import type { AbcClass, Product } from '../types/inventory'

interface AbcDistributionCardProps {
  products: Product[]
  selectedAbc: string
  onToggleAbc: (abcClass: AbcClass) => void
}

export function AbcDistributionCard({
  products,
  selectedAbc,
  onToggleAbc,
}: AbcDistributionCardProps) {
  const groups = (['A', 'B', 'C'] as const).map((key, i) => ({
    key,
    name: ['Clase A', 'Clase B', 'Clase C'][i],
    color: ['#1b6b5c', '#e9a028', '#9fb8b0'][i],
    count: products.filter(p => p.abc === key).length,
  }))

  const total = products.length || 1

  return (
    <section className={`${uiTokens.panel} p-4 xl:p-5`}>
      <h2 className="text-[18px] font-bold tracking-tight text-ink">Distribución ABC</h2>
      <p className={`mt-0.5 ${uiTokens.muted}`}>Productos por clasificación</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
        <div
          className="relative grid size-27 shrink-0 place-items-center rounded-full"
          style={{
            background: `conic-gradient(${groups[0].color} 0 ${(100 * groups[0].count) / total}%, ${groups[1].color} 0 ${(100 * (groups[0].count + groups[1].count)) / total}%, ${groups[2].color} 0)`,
          }}
        >
          <div className="grid size-19 content-center rounded-full bg-white text-center">
            <b className="text-xl leading-tight">{products.length}</b>
            <span className="text-xs text-muted">productos</span>
          </div>
        </div>
        <div className="min-w-28 flex-1">
          {groups.map(g => (
            <button
              key={g.key}
              aria-pressed={selectedAbc === g.key}
              className="flex min-h-11 w-full items-center gap-2 rounded-lg px-1 text-left hover:bg-mist aria-pressed:bg-[#edf6f1]"
              onClick={() => onToggleAbc(g.key)}
            >
              <span className="size-2.5 rounded-full" style={{ background: g.color }} />
              <span className={uiTokens.muted}>{g.name}</span>
              <strong className="ml-auto">{g.count}</strong>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
