import { ArrowLeft, Wand2 } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { FeedbackCard, KeywordCard, ScoreSummary, SectionCard, SectionScoresChart, SkillsDetected } from '@/components/resume/AnalysisSections'
import { ResumeStatusGate } from '@/components/resume/ResumeStatusGate'
import { glassButtonClass, GlassPanel } from '@/components/glass'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useResumeAnalysisQuery, useResumeQuery } from '@/queries/resumes'
import { paths } from '@/routes/paths'
import { describeApiError } from '@/utils/errorMessage'
import { formatDate } from '@/utils/format'

export default function ResumeResultsPage() {
  usePageTitle('Resume Analysis Results')
  const { resumeId } = useParams()
  const resume = useResumeQuery(resumeId)
  const ready = resume.data?.status === 'completed'
  const analysis = useResumeAnalysisQuery(resumeId, ready)

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="text-on-wallpaper space-y-3">
        <Link to={paths.resumeDetails(resumeId)} className="text-secondary inline-flex items-center gap-1.5 text-sm hover:text-(--text-primary)">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Resume details
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Resume Analysis Results</h1>
        {resume.data && (
          <p className="text-secondary text-base">
            {resume.data.name}
            {analysis.data && <> · analyzed {formatDate(analysis.data.analyzedAt)}</>}
          </p>
        )}
      </header>

      <ResumeStatusGate resume={resume}>
        {() => (
          <>
            {analysis.isPending && (
              <div role="status" aria-label="Loading analysis" className="grid gap-5 md:grid-cols-2">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-56 w-full" />
                ))}
              </div>
            )}
            {analysis.isError && (
              <GlassPanel variant="primary">
                <ErrorState title="Could not load the analysis" message={describeApiError(analysis.error)} onRetry={() => void analysis.refetch()} />
              </GlassPanel>
            )}
            {analysis.data && (
              <div className="space-y-5">
                <div className="grid gap-5 lg:grid-cols-2">
                  <ScoreSummary analysis={analysis.data} />
                  <SectionScoresChart analysis={analysis.data} />
                </div>
                <SkillsDetected skills={analysis.data.skills} />
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  <SectionCard title="Experience analysis" section={analysis.data.experience} />
                  <SectionCard title="Education analysis" section={analysis.data.education} />
                  <SectionCard title="Project analysis" section={analysis.data.projects} />
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <KeywordCard keywords={analysis.data.keywords} />
                  <SectionCard title="Formatting feedback" section={analysis.data.formatting} />
                </div>
                <div className="grid gap-5 lg:grid-cols-3">
                  <FeedbackCard kind="strengths" title="Strengths" items={analysis.data.strengths} />
                  <FeedbackCard kind="weaknesses" title="Weaknesses" items={analysis.data.weaknesses} />
                  <FeedbackCard kind="recommendations" title="Improvement recommendations" items={analysis.data.recommendations} />
                </div>
                <div>
                  <Link to={paths.resumeImprovement} className={glassButtonClass({ variant: 'primary' })}>
                    <Wand2 className="size-4" aria-hidden="true" />
                    Improve this resume
                  </Link>
                </div>
              </div>
            )}
          </>
        )}
      </ResumeStatusGate>
    </div>
  )
}
