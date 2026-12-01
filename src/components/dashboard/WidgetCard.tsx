import type { LucideIcon } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { Link } from 'react-router'
import { GlassPanel } from '@/components/glass'
import { cn } from '@/utils/cn'

interface WidgetCardProps {
  title: string
  icon: LucideIcon
  action?: { label: string; to: string }
  children: ReactNode
  className?: string
}

/** Shared frame for dashboard widgets: icon, heading, optional action link, and content. */
export function WidgetCard({ title, icon: Icon, action, children, className }: WidgetCardProps) {
  const headingId = useId()
  return (
    <GlassPanel as="section" aria-labelledby={headingId} variant="secondary" padding="md" className={cn('flex h-full flex-col', className)}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-[10px] border border-white/15 bg-white/8" aria-hidden="true">
            <Icon className="size-4 text-(--color-accent-400)" />
          </span>
          <h2 id={headingId} className="text-sm font-semibold tracking-tight">
            {title}
          </h2>
        </div>
        {action && (
          <Link to={action.to} className="text-secondary inline-flex items-center gap-1 rounded-md text-xs font-medium hover:text-(--text-primary)">
            {action.label}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
      <div className="flex-1">{children}</div>
    </GlassPanel>
  )
}
