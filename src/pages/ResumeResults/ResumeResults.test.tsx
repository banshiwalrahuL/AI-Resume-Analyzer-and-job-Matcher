import { screen } from '@testing-library/react'
import { createSampleAnalysis, createSampleResumes } from '@/mocks/resumes'
import { resumeService } from '@/services/resume.service'
import { renderRoute } from '@/test/renderWithProviders'
import ResumeResultsPage from './index'

const route = { path: '/resume-analyzer/:resumeId/results', initialEntry: '/resume-analyzer/sample-resume-3/results' }
const [completed] = createSampleResumes()

describe('ResumeResultsPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('renders every analysis section for a completed resume', async () => {
    vi.spyOn(resumeService, 'get').mockResolvedValue(completed!)
    vi.spyOn(resumeService, 'getAnalysis').mockResolvedValue(createSampleAnalysis('sample-resume-3'))
    renderRoute(<ResumeResultsPage />, route)
    expect(await screen.findByRole('img', { name: 'Overall resume score: 82 out of 100' })).toBeInTheDocument()
    for (const name of ['Section scores', 'Skills detected', 'Experience analysis', 'Education analysis', 'Project analysis', 'Keyword analysis', 'Formatting feedback', 'Strengths', 'Weaknesses', 'Improvement recommendations']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    expect(screen.getByText(/do not represent the result of any commercial ATS/)).toBeInTheDocument()
  })

  it('shows the pipeline instead of results while analysis is running', async () => {
    vi.spyOn(resumeService, 'get').mockResolvedValue({ ...completed!, status: 'analyzing', overallScore: undefined })
    const analysis = vi.spyOn(resumeService, 'getAnalysis')
    renderRoute(<ResumeResultsPage />, route)
    expect(await screen.findByText('Analysis in progress')).toBeInTheDocument()
    expect(analysis).not.toHaveBeenCalled()
  })

  it('shows the failure reason when analysis failed', async () => {
    vi.spyOn(resumeService, 'get').mockResolvedValue({ ...completed!, status: 'failed', failureReason: 'Unreadable file.' })
    renderRoute(<ResumeResultsPage />, route)
    expect(await screen.findByRole('heading', { name: 'Analysis failed' })).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('Unreadable file.')
  })
})
