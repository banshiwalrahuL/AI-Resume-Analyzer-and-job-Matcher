import { Briefcase } from 'lucide-react'
import { Link } from 'react-router'
import { glassButtonClass } from '@/components/glass'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { paths } from '@/routes/paths'
import type { DashboardData } from '@/types'
import { WidgetCard } from './WidgetCard'

export function JobMatchesCard({ data }: { data: DashboardData['jobMatches'] }) {
  return (
    <WidgetCard title="Job matches" icon={Briefcase} action={{ label: 'View all', to: paths.jobMatcher }}>
      {data.total === 0 && !data.best ? (
        <EmptyState
          icon={Briefcase}
          title="No matches yet"
          description="Analyze a resume and we will look for roles that fit your skills."
          action={<Link to={paths.resumeAnalyzer} className={glassButtonClass({ variant: 'primary', size: 'sm' })}>Analyze a resume</Link>}
        />
      ) : (
        <div className="space-y-5">
          <div>
            <p className="text-4xl leading-none font-semibold tabular-nums">{data.total}</p>
            <p className="text-secondary mt-1.5 text-sm">matching jobs</p>
          </div>
          {data.best && (
            <div className="rounded-xl border border-white/12 bg-white/6 p-3.5">
              <p className="text-muted text-xs">Best match</p>
              <Link to={paths.jobDetails(data.best.id)} className="mt-1.5 block rounded text-sm font-medium hover:underline">
                {data.best.title}
              </Link>
              <p className="text-muted text-xs">{data.best.company}</p>
              <Badge tone="accent" className="mt-2.5 tabular-nums">{data.best.matchPercent}% match</Badge>
            </div>
          )}
          {data.recommended.length > 0 && (
            <div>
              <h3 className="text-muted mb-2 text-xs">Recommended opportunities</h3>
              <ul className="space-y-1.5 text-sm">
                {data.recommended.map((job) => (
                  <li key={job.id} className="flex items-center justify-between gap-3">
                    <Link to={paths.jobDetails(job.id)} className="text-secondary truncate rounded hover:text-(--text-primary)">
                      {job.title}
                    </Link>
                    <span className="text-muted shrink-0 tabular-nums">{job.matchPercent}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </WidgetCard>
  )
}
