import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { GlassPanel, glassButtonClass } from '@/components/glass'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { AnalysisProgress } from '@/components/resume/AnalysisProgress'
import { paths } from '@/routes/paths'
import type { Resume } from '@/types'
import { describeApiError } from '@/utils/errorMessage'

interface ResumeStatusGateProps {
  resume: { data?: Resume; isPending: boolean; isError: boolean; error: unknown; refetch: () => unknown }
  /** Rendered only once the resume exists and its analysis is complete. */
  children: (resume: Resume) => ReactNode
}

/** Shared loading, error and in-progress handling for pages that depend on a finished analysis. */
export function ResumeStatusGate({ resume, children }: ResumeStatusGateProps) {
  if (resume.isPending) {
    return (
      <div role="status" aria-label="Loading resume" className="space-y-4">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }
  if (resume.isError || !resume.data) {
    return (
      <GlassPanel variant="primary">
        <ErrorState title="Could not load this resume" message={describeApiError(resume.error)} onRetry={() => void resume.refetch()} />
      </GlassPanel>
    )
  }
  const data = resume.data
  if (data.status !== 'completed') {
    return (
      <GlassPanel variant="primary" padding="lg" className="space-y-5">
        <h2 className="text-lg font-semibold tracking-tight">{data.status === 'failed' ? 'Analysis failed' : 'Analysis in progress'}</h2>
        <AnalysisProgress status={data.status} errorMessage={data.failureReason} />
        <Link to={paths.resumeAnalyzer} className={glassButtonClass({ variant: 'secondary', size: 'sm' })}>
          Back to Resume Analyzer
        </Link>
      </GlassPanel>
    )
  }
  return <>{children(data)}</>
}
