import { TriangleAlert } from 'lucide-react'
import { GlassButton } from '@/components/glass'

interface ErrorStateProps {
  title?: string
  message: string
  onRetry?: () => void
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <span className="grid size-11 place-items-center rounded-2xl border border-[#ff9a9a]/30 bg-[#ff6b6b]/12" aria-hidden="true">
        <TriangleAlert className="size-5 text-(--status-danger)" />
      </span>
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-secondary mt-1 max-w-sm text-sm">{message}</p>
      </div>
      {onRetry && (
        <GlassButton variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </GlassButton>
      )}
    </div>
  )
}
