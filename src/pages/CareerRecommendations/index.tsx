import { Compass } from 'lucide-react'
import { useState } from 'react'
import { CareerComparison } from '@/components/careers/CareerComparison'
import { CareerDetail } from '@/components/careers/CareerDetail'
import { GlassPanel, GlassTabs } from '@/components/glass'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useCareersQuery } from '@/queries/careers'
import { describeApiError } from '@/utils/errorMessage'

export default function CareerRecommendationsPage() {
  usePageTitle('Career Recommendations')
  const careers = useCareersQuery()
  const [selectedId, setSelectedId] = useState<string | undefined>()

  const list = [...(careers.data ?? [])].sort((a, b) => b.suitabilityPercent - a.suitabilityPercent)
  const selected = list.find((c) => c.id === selectedId) ?? list[0]

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="text-on-wallpaper">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Career Recommendations</h1>
        <p className="text-secondary mt-2 max-w-2xl text-base sm:text-lg">
          Career paths that fit your skills, what each one needs, and how to get there.
        </p>
      </header>

      {careers.isPending && (
        <div role="status" aria-label="Loading career recommendations" className="space-y-5">
          <Skeleton className="h-12 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-3xl" />
        </div>
      )}

      {careers.isError && (
        <GlassPanel variant="primary">
          <ErrorState title="Could not load recommendations" message={describeApiError(careers.error)} onRetry={() => void careers.refetch()} />
        </GlassPanel>
      )}

      {careers.data && list.length === 0 && (
        <GlassPanel variant="primary">
          <EmptyState icon={Compass} title="No recommendations yet" description="Analyze a resume and recommendations will appear here." />
        </GlassPanel>
      )}

      {selected && (
        <>
          <GlassTabs
            aria-label="Recommended career paths"
            value={selected.id}
            onChange={setSelectedId}
            tabs={list.map((c) => ({ id: c.id, label: `${c.title} · ${c.suitabilityPercent}%`, ariaLabel: `${c.title}, ${c.suitabilityPercent} percent suitable` }))}
          >
            <CareerDetail career={selected} />
          </GlassTabs>
          {list.length > 1 && <CareerComparison careers={list.slice(0, 3)} />}
        </>
      )}
    </div>
  )
}
