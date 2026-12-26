import { uiTokens } from '../../../core/theme/uiTokens'
import { Icon } from '../../../shared/components/Icon'
import { Pill } from '../../../shared/components/Pill'
import { units } from '../../../shared/utils/formatters'
import type { Product } from '../../inventory'
import { stages } from '../constants/stages'

interface TraceabilityCardProps {
  products: Product[]
  selectedStage: number | null
  onSelectStage: (stage: number | null) => void
}

export function TraceabilityCard({
  products,
  selectedStage,
  onSelectStage,
}: TraceabilityCardProps) {
  return (
    <section className={`${uiTokens.panel} p-5`} aria-labelledby="trace-title">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 id="trace-title" className="text-[18px] font-bold tracking-tight text-ink">
            Trazabilidad en tiempo real
          </h2>
          <p className={`mt-0.5 ${uiTokens.muted}`}>
            Flujo de productos a través de la cadena de suministro
          </p>
        </div>
        <Pill className="bg-[#e6f2eb] text-[#176049]">
          <span className="size-1.5 rounded-full bg-[#258366]" /> Simulación
        </Pill>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-0">
        {stages.map((s, i) => (
          <div key={s.name} className="relative min-w-0">
            {i < 3 && (
              <span className="pointer-events-none absolute top-[26px] left-[calc(50%+32px)] z-0 hidden w-[calc(100%-64px)] border-t border-dashed border-[#b5ccc4] md:block" />
            )}
            <button
              type="button"
              aria-pressed={selectedStage === i}
              onClick={() => onSelectStage(selectedStage === i ? null : i)}
              className="relative z-10 flex min-h-24 w-full flex-col items-center rounded-xl p-1 text-center hover:bg-mist aria-pressed:bg-[#edf6f1]"
            >
              <span
                className={`grid size-11 place-items-center rounded-xl ${
                  selectedStage === i || (selectedStage === null && i === 1)
                    ? 'bg-[#dcefe6] text-[#155d4f]'
                    : 'bg-[#f0f6f3] text-[#306b5f]'
                }`}
              >
                <Icon name={s.icon} />
              </span>
              <span className="mt-1.5 font-bold text-ink">{s.name}</span>
              <span className={uiTokens.muted}>
                {units(products.filter(p => p.stage === i).reduce((n, p) => n + p.qty, 0))} unidades
              </span>
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
