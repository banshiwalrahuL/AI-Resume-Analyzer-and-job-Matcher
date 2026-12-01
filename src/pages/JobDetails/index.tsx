import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { ScoreRing } from '@/components/charts/ScoreRing'
import { JobMeta } from '@/components/jobs/JobCard'
import { SaveJobButton } from '@/components/jobs/SaveJobButton'
import { glassButtonClass, GlassPanel } from '@/components/glass'
import { Badge } from '@/components/ui/Badge'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobQuery } from '@/queries/jobs'
import { paths } from '@/routes/paths'
import { describeApiError } from '@/utils/errorMessage'
import { formatRelativeDate } from '@/utils/format'

function SkillList({ title, skills, tone, empty }: { title: string; skills: string[]; tone: 'accent' | 'warm'; empty: string }) {
  return (
    <GlassPanel as="section" aria-label={title} variant="secondary" className="h-full">
      <h2 className="mb-3 text-sm font-semibold tracking-tight">{title}</h2>
      {skills.length ? (
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill}>
              <Badge tone={tone}>{skill}</Badge>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-secondary text-sm">{empty}</p>
      )}
    </GlassPanel>
  )
}

export default function JobDetailsPage() {
  const { jobId } = useParams()
  const job = useJobQuery(jobId)
  usePageTitle(job.data ? job.data.title : 'Job Details')

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link to={paths.jobMatcher} className="text-secondary text-on-wallpaper inline-flex items-center gap-1.5 text-sm hover:text-(--text-primary)">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Job Matcher
      </Link>

      {job.isPending && (
        <div role="status" aria-label="Loading job" className="space-y-4">
          <Skeleton className="h-48 w-full rounded-3xl" />
          <Skeleton className="h-64 w-full rounded-3xl" />
        </div>
      )}

      {job.isError && (
        <GlassPanel variant="primary">
          <ErrorState title="Could not load this job" message={describeApiError(job.error)} onRetry={() => void job.refetch()} />
        </GlassPanel>
      )}

      {job.data && (
        <>
          <GlassPanel as="article" aria-labelledby="job-title" variant="primary" padding="lg" className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="min-w-0 space-y-3">
                <h1 id="job-title" className="text-3xl font-semibold tracking-tight">
                  {job.data.title}
                </h1>
                <JobMeta job={job.data} />
                <p className="text-muted text-xs">
                  Posted {formatRelativeDate(job.data.postedAt)} · Source: {job.data.source}
                </p>
              </div>
              <ScoreRing value={job.data.matchPercent} size={104} strokeWidth={9} caption="match" label={`Match: ${job.data.matchPercent} percent`} />
            </div>
            <div className="flex flex-wrap items-start gap-3">
              <a
                href={job.data.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Apply on external site for ${job.data.title} (opens in a new tab)`}
                className={glassButtonClass({ variant: 'primary', size: 'lg' })}
              >
                Apply on external site
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
              <SaveJobButton job={job.data} size="md" />
            </div>
            <p className="text-muted text-xs">Applications are completed on the employer or source website. This app does not submit applications for you.</p>
          </GlassPanel>

          <div className="grid gap-5 md:grid-cols-2">
            <SkillList title="Matching skills" skills={job.data.matchingSkills} tone="accent" empty="None of the required skills were found in your resume." />
            <SkillList title="Missing skills" skills={job.data.missingSkills} tone="warm" empty="You have every skill this role lists." />
          </div>

          <GlassPanel as="section" aria-label="Match explanation" variant="secondary" padding="lg">
            <h2 className="mb-2 text-sm font-semibold tracking-tight">Why this match</h2>
            <p className="text-secondary leading-relaxed">{job.data.explanation}</p>
            {job.data.missingSkills.length > 0 && (
              <Link to={paths.skillGap} className="mt-4 inline-block rounded text-sm font-medium text-(--color-accent-400) underline underline-offset-4">
                See how to close the skill gap
              </Link>
            )}
          </GlassPanel>

          <GlassPanel as="section" aria-label="Job description" variant="secondary" padding="lg">
            <h2 className="mb-3 text-sm font-semibold tracking-tight">Job description</h2>
            <div className="text-secondary space-y-3 leading-relaxed">
              {(job.data.description ?? 'No description is available for this listing.').split('\n\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h3 className="mt-6 mb-3 text-sm font-semibold tracking-tight">Required skills</h3>
            <ul className="flex flex-wrap gap-2">
              {job.data.requiredSkills.map((skill) => (
                <li key={skill}>
                  <Badge tone="neutral">{skill}</Badge>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </>
      )}
    </div>
  )
}
