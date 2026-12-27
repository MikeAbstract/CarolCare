import { uiTokens } from '../../../core/theme/uiTokens'
import { Icon } from '../../../shared/components/Icon'
import { Pill } from '../../../shared/components/Pill'
import { sensors } from '../constants/sensors'

interface MonitoringCardProps {
  showFooterLink: boolean
  onViewSensors: () => void
}

export function MonitoringCard({ showFooterLink, onViewSensors }: MonitoringCardProps) {
  return (
    <section className={`${uiTokens.panel} p-4 xl:p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-[18px] font-bold tracking-tight text-ink">Monitoreo IoT & RFID</h2>
          <p className={`mt-0.5 ${uiTokens.muted}`}>Condiciones del almacén</p>
        </div>
        <Pill className="bg-[#e6f2eb] text-[#176049]">
          <span className="size-1.5 rounded-full bg-current" /> En línea
        </Pill>
      </div>
      <div className="mt-4 grid gap-2.5">
        {sensors.map(s => (
          <div
            key={s.name}
            className="flex flex-wrap items-center gap-3 rounded-[11px] border border-line bg-[#fafcfb] p-2.5"
          >
            <span className={`grid size-9 shrink-0 place-items-center rounded-[9px] ${s.tone}`}>
              <Icon name={s.icon} size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-ink">{s.name}</h3>
              <p className={uiTokens.muted}>{s.description}</p>
            </div>
            <p className="ml-auto text-lg font-bold tracking-tight tabular-nums text-ink">
              {s.value}
              <span className="ml-0.5 text-sm font-semibold">{s.unit}</span>
            </p>
          </div>
        ))}
      </div>
      {showFooterLink && (
        <button
          className="mt-2 flex min-h-11 items-center gap-2 font-bold text-emerald"
          onClick={onViewSensors}
        >
          Ver sensores <Icon name="arrow" size={17} />
        </button>
      )}
    </section>
  )
}
