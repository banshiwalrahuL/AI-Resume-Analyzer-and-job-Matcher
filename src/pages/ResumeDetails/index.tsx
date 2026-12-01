import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { ResumeStatusBadge, ResumeVersionList } from '@/components/resume/ResumeVersionList'
import { glassButtonClass, GlassPanel } from '@/components/glass'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useResumeQuery, useResumesQuery } from '@/queries/resumes'
import { paths } from '@/routes/paths'
import { describeApiError } from '@/utils/errorMessage'
import { formatDate, formatFileSize } from '@/utils/format'

export default function ResumeDetailsPage() {
  usePageTitle('Resume Details')
  const { resumeId } = useParams()
  const resume = useResumeQuery(resumeId)
  const versions = useResumesQuery()

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="text-on-wallpaper space-y-3">
        <Link to={paths.resumeAnalyzer} className="text-secondary inline-flex items-center gap-1.5 text-sm hover:text-(--text-primary)">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Resume Analyzer
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Resume Details</h1>
      </header>

      {resume.isPending && (
        <div role="status" aria-label="Loading resume">
          <Skeleton className="h-56 w-full" />
        </div>
      )}
      {resume.isError && (
        <GlassPanel variant="primary">
          <ErrorState title="Could not load this resume" message={describeApiError(resume.error)} onRetry={() => void resume.refetch()} />
        </GlassPanel>
      )}

      {resume.data && (
        <GlassPanel as="section" aria-labelledby="resume-summary" variant="primary" padding="lg" className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 id="resume-summary" className="truncate text-xl font-semibold tracking-tight">
                {resume.data.name}
              </h2>
              <p className="text-secondary mt-1 text-sm">Version {resume.data.version}</p>
            </div>
            <ResumeStatusBadge status={resume.data.status} />
          </div>
          <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['File type', resume.data.fileType.toUpperCase()],
              ['Size', formatFileSize(resume.data.sizeBytes)],
              ['Uploaded', formatDate(resume.data.uploadedAt)],
              ['Overall score', resume.data.overallScore !== undefined ? `${resume.data.overallScore} / 100 (estimate)` : 'Not available yet'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <dt className="text-muted text-xs">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          {resume.data.status === 'failed' && resume.data.failureReason && (
            <p role="alert" className="text-sm text-(--status-danger)">{resume.data.failureReason}</p>
          )}
          <div className="flex flex-wrap gap-3">
            {resume.data.status === 'completed' ? (
              <Link to={paths.resumeResults(resume.data.id)} className={glassButtonClass({ variant: 'primary' })}>
                View analysis results
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link to={paths.resumeResults(resume.data.id)} className={glassButtonClass({ variant: 'secondary' })}>
                Check analysis status
              </Link>
            )}
            <Link to={paths.resumeImprovement} className={glassButtonClass({ variant: 'secondary' })}>
              Improve this resume
            </Link>
          </div>
        </GlassPanel>
      )}

      <GlassPanel as="section" aria-labelledby="all-versions" variant="secondary" padding="lg" className="space-y-5">
        <h2 id="all-versions" className="text-lg font-semibold tracking-tight">
          All versions
        </h2>
        {versions.isPending && (
          <div role="status" aria-label="Loading versions">
            <Skeleton className="h-24 w-full" />
          </div>
        )}
        {versions.isError && <ErrorState title="Could not load versions" message={describeApiError(versions.error)} onRetry={() => void versions.refetch()} />}
        {versions.data && <ResumeVersionList resumes={versions.data} />}
      </GlassPanel>
    </div>
  )
}
