import type { ReactNode } from 'react'
import { uiTokens } from '../../core/theme/uiTokens'
import { Icon, type IconName } from './Icon'

interface MetricCardProps {
  title: string
  value: string
  icon: IconName
  tone: string
  children: ReactNode
}

export function MetricCard({ title, value, icon, tone, children }: MetricCardProps) {
  return (
    <article className={`${uiTokens.panel} min-w-0 px-4 py-4 xl:px-5`}>
      <div className="flex min-h-10 items-center gap-3">
        <span className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${tone}`}>
          <Icon name={icon} />
        </span>
        <h2 className="font-semibold leading-tight text-muted">{title}</h2>
      </div>
      <p className="mt-3 text-[29px] leading-none font-bold tracking-[-.05em] tabular-nums text-ink">
        {value}
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {children}
      </div>
    </article>
  )
}
