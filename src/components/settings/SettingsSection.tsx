import { useId, type ReactNode } from 'react'
import { GlassPanel } from '@/components/glass'
import { cn } from '@/utils/cn'

interface SettingsSectionProps {
  title: string
  description?: string
  children: ReactNode
  danger?: boolean
}

export function SettingsSection({ title, description, children, danger }: SettingsSectionProps) {
  const id = useId()
  return (
    <GlassPanel as="section" aria-labelledby={id} variant="secondary" padding="lg" className={cn('space-y-5', danger && 'border-[#ff9a9a]/35')}>
      <div>
        <h2 id={id} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
        {description && <p className="text-secondary mt-1 text-sm leading-relaxed">{description}</p>}
      </div>
      {children}
    </GlassPanel>
  )
}
