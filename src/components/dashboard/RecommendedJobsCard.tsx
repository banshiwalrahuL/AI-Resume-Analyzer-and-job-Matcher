import { MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { paths } from '@/routes/paths'
import type { JobMatch } from '@/types'
import { WidgetCard } from './WidgetCard'

export function RecommendedJobsCard({ data }: { data: JobMatch[] }) {
  return (
    <WidgetCard title="Recommended jobs" icon={Sparkles} action={{ label: 'Browse jobs', to: paths.jobMatcher }}>
      {data.length === 0 ? (
        <EmptyState icon={Sparkles} title="No recommendations yet" description="Recommended roles appear after your resume is analyzed." />
      ) : (
        <ul className="space-y-3">
          {data.map((job) => (
            <li key={job.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate font-medium">{job.title}</h3>
                  <p className="text-secondary mt-0.5 flex flex-wrap items-center gap-x-2 text-sm">
                    <span>{job.company}</span>
                    <span className="text-muted inline-flex items-center gap-1 text-xs">
                      <MapPin className="size-3" aria-hidden="true" />
                      {job.location}
                    </span>
                  </p>
                </div>
                <Badge tone="accent" className="shrink-0 tabular-nums">{job.matchPercent}% match</Badge>
              </div>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Required skills">
                {job.requiredSkills.slice(0, 4).map((skill) => (
                  <li key={skill}>
                    <Badge tone={job.matchingSkills.includes(skill) ? 'neutral' : 'warm'}>{skill}</Badge>
                  </li>
                ))}
              </ul>
              <Link to={paths.jobDetails(job.id)} aria-label={`View details for ${job.title}`} className="text-secondary mt-3 inline-block rounded text-xs font-medium underline underline-offset-4 hover:text-(--text-primary)">
                View details
              </Link>
            </li>
          ))}
        </ul>
      )}
    </WidgetCard>
  )
}
