import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
      <span className="grid size-11 place-items-center rounded-2xl border border-white/15 bg-white/8" aria-hidden="true">
        <Icon className="text-muted size-5" />
      </span>
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-secondary mt-1 max-w-xs text-sm">{description}</p>
      </div>
      {action}
    </div>
  )
}
