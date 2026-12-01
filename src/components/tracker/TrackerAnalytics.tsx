import { ActivityBars, type ActivityDatum } from '@/components/charts/ActivityBars'
import { chartColors } from '@/components/charts/chartColors'
import { WeeklyBars } from '@/components/charts/WeeklyBars'
import { GlassPanel } from '@/components/glass'
import type { JobApplication } from '@/types'
import { applicationStatuses, computeTrackerStats, groupByStatus, weeklyApplicationCounts } from '@/utils/applications'

const statusColors = { saved: chartColors.silver, applied: chartColors.blue, shortlisted: chartColors.accent, interview: chartColors.warm, rejected: '#ff9a9a', selected: '#7ee2b0' } as const

const pct = (v: number | null) => (v === null ? '—' : `${v}%`)

export function TrackerAnalytics({ applications }: { applications: JobApplication[] }) {
  const stats = computeTrackerStats(applications)
  const groups = groupByStatus(applications)
  const statusData: ActivityDatum[] = applicationStatuses.map(({ id, label }) => ({ label: label === 'Interview Scheduled' ? 'Interview' : label, value: groups[id].length, fill: statusColors[id] }))
  const weekly = weeklyApplicationCounts(applications)

  return (
    <section aria-labelledby="analytics-title" className="space-y-5">
      <h2 id="analytics-title" className="text-on-wallpaper text-xl font-semibold tracking-tight">
        Analytics
      </h2>
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ['Tracked', String(stats.total), 'applications in total'],
          ['Response rate', pct(stats.responseRate), 'of applied roles replied'],
          ['Interview rate', pct(stats.interviewRate), 'of applied roles reached interview'],
          ['Offers', String(stats.offers), 'marked as selected'],
        ].map(([label, value, note]) => (
          <GlassPanel key={label} variant="secondary" padding="md">
            <dt className="text-muted text-xs">{label}</dt>
            <dd className="mt-1.5">
              <span className="block text-3xl leading-none font-semibold tabular-nums">{value}</span>
              <span className="text-muted mt-2 block text-xs">{note}</span>
            </dd>
          </GlassPanel>
        ))}
      </dl>
      <div className="grid gap-5 lg:grid-cols-2">
        <GlassPanel as="section" aria-label="Applications by status" variant="secondary" padding="md">
          <h3 className="mb-4 text-sm font-semibold tracking-tight">By status</h3>
          <ActivityBars data={statusData} />
          <ul className="sr-only">
            {statusData.map((d) => (
              <li key={d.label}>
                {d.label}: {d.value}
              </li>
            ))}
          </ul>
        </GlassPanel>
        <GlassPanel as="section" aria-label="Applications per week" variant="secondary" padding="md">
          <h3 className="mb-4 text-sm font-semibold tracking-tight">Applications per week</h3>
          <WeeklyBars data={weekly} />
          <ul className="sr-only">
            {weekly.map((d) => (
              <li key={d.label}>
                Week of {d.label}: {d.value}
              </li>
            ))}
          </ul>
        </GlassPanel>
      </div>
    </section>
  )
}
