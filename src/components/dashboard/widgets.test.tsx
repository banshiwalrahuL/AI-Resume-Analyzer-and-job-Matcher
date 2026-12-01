import { screen } from '@testing-library/react'
import { createSampleDashboard } from '@/mocks/dashboard'
import { renderRoute } from '@/test/renderWithProviders'
import { ApplicationActivityCard } from './ApplicationActivityCard'
import { ProfileCompletionCard } from './ProfileCompletionCard'
import { RecentAnalysisCard } from './RecentAnalysisCard'
import { RecommendedJobsCard } from './RecommendedJobsCard'
import { ResumeScoreCard } from './ResumeScoreCard'

const sample = createSampleDashboard()

describe('dashboard widgets', () => {
  it('ResumeScoreCard shows the score, trend and disclaimer', () => {
    renderRoute(<ResumeScoreCard data={sample.resumeScore} />)
    expect(screen.getByRole('img', { name: 'Resume score: 82 out of 100' })).toBeInTheDocument()
    expect(screen.getByText('+8 since previous')).toBeInTheDocument()
    expect(screen.getByText(/not a commercial ATS result/)).toBeInTheDocument()
  })

  it('ResumeScoreCard hides the trend when there is only one analysis', () => {
    const only = sample.resumeScore && { ...sample.resumeScore, history: sample.resumeScore.history.slice(-1) }
    renderRoute(<ResumeScoreCard data={only ?? null} />)
    expect(screen.queryByText(/since previous/)).not.toBeInTheDocument()
  })

  it('ResumeScoreCard shows an empty state without data', () => {
    renderRoute(<ResumeScoreCard data={null} />)
    expect(screen.getByText('No resume analyzed yet')).toBeInTheDocument()
  })

  it('ProfileCompletionCard lists missing items and links to the profile', () => {
    renderRoute(<ProfileCompletionCard data={sample.profile} />)
    expect(screen.getByRole('progressbar', { name: 'Profile completion' })).toHaveAttribute('aria-valuenow', '63')
    expect(screen.getByText('Career interests')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Complete profile' })).toHaveAttribute('href', '/profile')
  })

  it('RecentAnalysisCard links each report', () => {
    renderRoute(<RecentAnalysisCard data={sample.recentAnalyses} />)
    expect(screen.getAllByRole('link', { name: /View report/ })).toHaveLength(sample.recentAnalyses.length)
  })

  it('RecentAnalysisCard shows an empty state', () => {
    renderRoute(<RecentAnalysisCard data={[]} />)
    expect(screen.getByText('No analyses yet')).toBeInTheDocument()
  })

  it('RecommendedJobsCard shows match, skills and a details link', () => {
    renderRoute(<RecommendedJobsCard data={sample.recommendedJobs} />)
    expect(screen.getByRole('link', { name: /View details for Frontend Developer/ })).toHaveAttribute('href', '/job-matcher/sample-job-1')
    expect(screen.getByText('91% match')).toBeInTheDocument()
  })

  it('ApplicationActivityCard shows all five statuses as text', () => {
    renderRoute(<ApplicationActivityCard data={sample.applicationActivity} />)
    for (const label of ['Applied', 'Shortlisted', 'Interviews', 'Rejected', 'Selected']) {
      expect(screen.getByText(label, { selector: 'dt' })).toBeInTheDocument()
    }
  })

  it('ApplicationActivityCard shows an empty state with no applications', () => {
    renderRoute(<ApplicationActivityCard data={{ applied: 0, shortlisted: 0, interviews: 0, rejected: 0, selected: 0 }} />)
    expect(screen.getByText('No applications tracked')).toBeInTheDocument()
  })
})
