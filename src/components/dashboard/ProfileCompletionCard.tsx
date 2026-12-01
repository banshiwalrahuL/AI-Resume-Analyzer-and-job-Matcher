import { CircleCheck, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import { glassButtonClass } from '@/components/glass'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { paths } from '@/routes/paths'
import type { DashboardData } from '@/types'
import { WidgetCard } from './WidgetCard'

export function ProfileCompletionCard({ data }: { data: DashboardData['profile'] }) {
  const complete = data.completionPercent >= 100 && data.missing.length === 0

  return (
    <WidgetCard title="Profile completion" icon={UserRound}>
      <div className="flex h-full flex-col gap-4">
        <div>
          <p className="text-4xl leading-none font-semibold tabular-nums">{Math.round(data.completionPercent)}%</p>
          <ProgressBar value={data.completionPercent} label="Profile completion" className="mt-3" />
        </div>
        {complete ? (
          <p className="text-secondary flex items-center gap-2 text-sm">
            <CircleCheck className="size-4 text-(--status-success)" aria-hidden="true" />
            Your profile is complete.
          </p>
        ) : (
          <>
            <div>
              <h3 className="text-muted mb-2 text-xs">Missing information</h3>
              <ul className="text-secondary space-y-1.5 text-sm">
                {data.missing.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="size-1.5 shrink-0 rounded-full bg-(--color-bronze-400)" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Link to={paths.profile} className={glassButtonClass({ variant: 'secondary', size: 'sm', className: 'mt-auto w-full' })}>
              Complete profile
            </Link>
          </>
        )}
      </div>
    </WidgetCard>
  )
}
