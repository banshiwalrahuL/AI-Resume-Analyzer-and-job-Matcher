import { useState } from 'react'
import { ScoreRing } from '@/components/charts/ScoreRing'
import { GlassDropdown, GlassPanel } from '@/components/glass'
import { LearningRoadmap } from '@/components/skillgap/LearningRoadmap'
import { SkillCategoryPanel } from '@/components/skillgap/SkillCategoryPanel'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSkillGapQuery, useUpdateSkillProgressMutation } from '@/queries/skillGap'
import { describeApiError } from '@/utils/errorMessage'
import { computeReadiness } from '@/utils/skillGap'

export default function SkillGapPage() {
  usePageTitle('Skill Gap Analysis')
  const [role, setRole] = useState<string | undefined>()
  const report = useSkillGapQuery(role)
  const updateProgress = useUpdateSkillProgressMutation(role)

  const data = report.data
  const readiness = data ? computeReadiness(data.items) : 0
  const count = (status: 'matching' | 'partial' | 'missing') => data?.items.filter((i) => i.status === status).length ?? 0
  const remainingWeeks = data
    ? Math.round(data.items.filter((i) => i.status !== 'matching').reduce((sum, i) => sum + (i.estimatedWeeks ?? 0) * (1 - (i.progressPercent ?? 0) / 100), 0))
    : 0

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="text-on-wallpaper">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Skill Gap Analysis</h1>
        <p className="text-secondary mt-2 max-w-2xl text-base sm:text-lg">
          Compare your skills with a target role and follow a plan to close the gap.
        </p>
      </header>

      {report.isPending && (
        <div role="status" aria-label="Loading skill gap analysis" className="space-y-5">
          <Skeleton className="h-40 w-full rounded-3xl" />
          <div className="grid gap-5 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-72 w-full rounded-3xl" />
            ))}
          </div>
        </div>
      )}

      {report.isError && (
        <GlassPanel variant="primary">
          <ErrorState title="Could not load the skill gap analysis" message={describeApiError(report.error)} onRetry={() => void report.refetch()} />
        </GlassPanel>
      )}

      {data && (
        <>
          <GlassPanel as="section" aria-label="Summary" variant="primary" padding="lg" className="grid items-center gap-8 md:grid-cols-[auto_1fr_16rem]">
            <ScoreRing value={readiness} size={132} caption="ready" label={`Readiness for ${data.targetRole}: ${readiness} percent`} />
            <div className="space-y-4">
              <p className="text-secondary text-sm">
                Readiness for <span className="font-medium text-(--text-primary)">{data.targetRole}</span>, based on how many required skills you match.
              </p>
              <dl className="grid grid-cols-3 gap-3 text-center">
                {([['matching', 'Matching'], ['partial', 'Partial'], ['missing', 'Missing']] as const).map(([status, label]) => (
                  <div key={status} className="rounded-xl border border-white/10 bg-white/5 px-2 py-3">
                    <dd className="text-2xl leading-none font-semibold tabular-nums">{count(status)}</dd>
                    <dt className="text-muted mt-1.5 text-xs">{label}</dt>
                  </div>
                ))}
              </dl>
              <p className="text-muted text-xs">About {remainingWeeks} weeks of learning left, based on estimates and your tracked progress.</p>
            </div>
            <GlassDropdown label="Target role" options={data.availableRoles.map((r) => ({ value: r, label: r }))} value={data.targetRole} onChange={setRole} />
          </GlassPanel>

          {updateProgress.isError && (
            <p role="alert" className="text-sm text-(--status-danger)">
              Could not save your progress: {describeApiError(updateProgress.error)}
            </p>
          )}

          <div className="grid items-start gap-5 lg:grid-cols-3">
            {(['matching', 'partial', 'missing'] as const).map((status) => (
              <SkillCategoryPanel
                key={status}
                status={status}
                items={data.items}
                onProgress={(skill, progressPercent) => updateProgress.mutate({ targetRole: data.targetRole, skill, progressPercent })}
              />
            ))}
          </div>

          <LearningRoadmap steps={data.roadmap} items={data.items} />
        </>
      )}
    </div>
  )
}
