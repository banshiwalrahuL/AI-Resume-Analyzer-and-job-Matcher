import { AIRecommendationsCard } from '@/components/dashboard/AIRecommendationsCard'
import { ApplicationActivityCard } from '@/components/dashboard/ApplicationActivityCard'
import { DashboardSkeleton } from '@/components/dashboard/DashboardSkeleton'
import { JobMatchesCard } from '@/components/dashboard/JobMatchesCard'
import { ProfileCompletionCard } from '@/components/dashboard/ProfileCompletionCard'
import { RecentAnalysisCard } from '@/components/dashboard/RecentAnalysisCard'
import { RecommendedJobsCard } from '@/components/dashboard/RecommendedJobsCard'
import { ResumeScoreCard } from '@/components/dashboard/ResumeScoreCard'
import { SkillsOverviewCard } from '@/components/dashboard/SkillsOverviewCard'
import { Reveal } from '@/components/common/Reveal'
import { FormStatus } from '@/components/ui/FormStatus'
import { ErrorState } from '@/components/ui/ErrorState'
import { GlassPanel } from '@/components/glass'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useDashboardQuery } from '@/queries/dashboard'
import { describeApiError } from '@/utils/errorMessage'

export default function DashboardPage() {
  usePageTitle('Dashboard')
  const { data, isPending, isError, error, refetch } = useDashboardQuery()

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="text-on-wallpaper">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Your Career Dashboard</h1>
        <p className="text-secondary mt-2 max-w-2xl text-base sm:text-lg">
          Track your progress, discover opportunities and build your professional future.
        </p>
      </header>

      {isPending && <DashboardSkeleton />}

      {isError && (
        <GlassPanel variant="primary">
          <ErrorState title="Could not load your dashboard" message={describeApiError(error)} onRetry={() => void refetch()} />
        </GlassPanel>
      )}

      {data && (
        <>
          {data.isSample && (
            <FormStatus tone="info">You are viewing sample data. Your own results appear here once the backend is connected.</FormStatus>
          )}
          <div className="grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-5"><ResumeScoreCard data={data.resumeScore} /></Reveal>
            <Reveal className="lg:col-span-7" delay={0.05}><SkillsOverviewCard data={data.skills} /></Reveal>
            <Reveal className="lg:col-span-4"><JobMatchesCard data={data.jobMatches} /></Reveal>
            <Reveal className="lg:col-span-4" delay={0.05}><ProfileCompletionCard data={data.profile} /></Reveal>
            <Reveal className="lg:col-span-4" delay={0.1}><ApplicationActivityCard data={data.applicationActivity} /></Reveal>
            <Reveal className="lg:col-span-7"><RecommendedJobsCard data={data.recommendedJobs} /></Reveal>
            <Reveal className="lg:col-span-5" delay={0.05}><RecentAnalysisCard data={data.recentAnalyses} /></Reveal>
            <Reveal className="lg:col-span-12"><AIRecommendationsCard data={data.aiRecommendations} /></Reveal>
          </div>
        </>
      )}
    </div>
  )
}
