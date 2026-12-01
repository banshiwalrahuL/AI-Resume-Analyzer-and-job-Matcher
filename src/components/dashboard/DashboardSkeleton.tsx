import { GlassPanel } from '@/components/glass'
import { Skeleton } from '@/components/ui/Skeleton'

function CardSkeleton({ className, rows = 3 }: { className?: string; rows?: number }) {
  return (
    <GlassPanel variant="secondary" className={className}>
      <Skeleton className="h-5 w-32" />
      <div className="mt-5 space-y-3">
        {Array.from({ length: rows }, (_, i) => (
          <Skeleton key={i} className="h-4 w-full" />
        ))}
      </div>
    </GlassPanel>
  )
}

/** Matches the dashboard grid so the layout does not jump when data arrives. */
export function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard" className="grid gap-5 lg:grid-cols-12">
      <CardSkeleton className="lg:col-span-5" rows={6} />
      <CardSkeleton className="lg:col-span-7" rows={6} />
      <CardSkeleton className="lg:col-span-4" />
      <CardSkeleton className="lg:col-span-4" />
      <CardSkeleton className="lg:col-span-4" />
      <CardSkeleton className="lg:col-span-7" rows={5} />
      <CardSkeleton className="lg:col-span-5" rows={5} />
    </div>
  )
}
