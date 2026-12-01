import { SquareKanban } from 'lucide-react'
import { Link } from 'react-router'
import { ActivityBars, type ActivityDatum } from '@/components/charts/ActivityBars'
import { chartColors } from '@/components/charts/chartColors'
import { glassButtonClass } from '@/components/glass'
import { EmptyState } from '@/components/ui/EmptyState'
import { paths } from '@/routes/paths'
import type { ApplicationActivity } from '@/types'
import { WidgetCard } from './WidgetCard'

export function ApplicationActivityCard({ data }: { data: ApplicationActivity }) {
  const rows: ActivityDatum[] = [
    { label: 'Applied', value: data.applied, fill: chartColors.blue },
    { label: 'Shortlisted', value: data.shortlisted, fill: chartColors.accent },
    { label: 'Interviews', value: data.interviews, fill: chartColors.warm },
    { label: 'Rejected', value: data.rejected, fill: '#ff9a9a' },
    { label: 'Selected', value: data.selected, fill: '#7ee2b0' },
  ]
  const total = rows.reduce((sum, row) => sum + row.value, 0)

  return (
    <WidgetCard title="Application activity" icon={SquareKanban} action={{ label: 'Tracker', to: paths.applicationTracker }}>
      {total === 0 ? (
        <EmptyState
          icon={SquareKanban}
          title="No applications tracked"
          description="Track the roles you apply to and see your progress here."
          action={<Link to={paths.applicationTracker} className={glassButtonClass({ variant: 'primary', size: 'sm' })}>Open tracker</Link>}
        />
      ) : (
        <div className="space-y-4">
          <ActivityBars data={rows.map(({ label, value, fill }) => ({ label, value, fill }))} />
          {/* The chart is visual only; this list gives screen readers the same numbers. */}
          <dl className="sr-only">
            {rows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-muted text-xs">{total} applications tracked in total</p>
        </div>
      )}
    </WidgetCard>
  )
}
