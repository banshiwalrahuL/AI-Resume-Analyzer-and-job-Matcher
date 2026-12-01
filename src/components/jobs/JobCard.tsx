import { Banknote, Building2, Clock, ExternalLink, MapPin, Briefcase } from 'lucide-react'
import { Link } from 'react-router'
import { GlassPanel, glassButtonClass } from '@/components/glass'
import { Badge } from '@/components/ui/Badge'
import { paths } from '@/routes/paths'
import type { JobMatch } from '@/types'
import { formatRelativeDate, formatSalary } from '@/utils/format'
import { modeLabel } from './labels'
import { SaveJobButton } from './SaveJobButton'

export function JobMeta({ job }: { job: JobMatch }) {
  return (
    <ul className="text-secondary flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
      <li className="flex items-center gap-1.5">
        <Building2 className="size-3.5" aria-hidden="true" />
        {job.company}
      </li>
      <li className="flex items-center gap-1.5">
        <MapPin className="size-3.5" aria-hidden="true" />
        {job.location} · {modeLabel[job.locationMode]}
      </li>
      <li className="flex items-center gap-1.5">
        <Briefcase className="size-3.5" aria-hidden="true" />
        {job.experience}
        {job.type === 'internship' && ' · Internship'}
      </li>
      {job.salary && (
        <li className="flex items-center gap-1.5">
          <Banknote className="size-3.5" aria-hidden="true" />
          {formatSalary(job.salary)}
        </li>
      )}
    </ul>
  )
}

export function JobCard({ job }: { job: JobMatch }) {
  return (
    <GlassPanel as="article" aria-labelledby={`job-${job.id}`} variant="secondary" padding="md" className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-2">
          <h3 id={`job-${job.id}`} className="text-lg font-semibold tracking-tight">
            <Link to={paths.jobDetails(job.id)} className="rounded hover:underline">
              {job.title}
            </Link>
          </h3>
          <JobMeta job={job} />
        </div>
        <Badge tone="accent" className="shrink-0 tabular-nums">{job.matchPercent}% match</Badge>
      </div>

      <ul className="flex flex-wrap gap-1.5" aria-label="Required skills">
        {job.requiredSkills.map((skill) => (
          <li key={skill}>
            <Badge tone={job.matchingSkills.includes(skill) ? 'accent' : 'warm'}>
              {skill}
              <span className="sr-only">{job.matchingSkills.includes(skill) ? ' (you have this)' : ' (missing)'}</span>
            </Badge>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <p className="text-muted flex items-center gap-1.5 text-xs">
          <Clock className="size-3.5" aria-hidden="true" />
          Posted {formatRelativeDate(job.postedAt)} · Source: {job.source}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <SaveJobButton job={job} />
          <Link to={paths.jobDetails(job.id)} aria-label={`View details for ${job.title}`} className={glassButtonClass({ variant: 'secondary', size: 'sm' })}>
            Details
          </Link>
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Apply for ${job.title} on the external site (opens in a new tab)`}
            className={glassButtonClass({ variant: 'primary', size: 'sm' })}
          >
            Apply
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </GlassPanel>
  )
}
