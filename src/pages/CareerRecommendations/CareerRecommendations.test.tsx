import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createSampleCareers } from '@/mocks/careers'
import { ApiError } from '@/services/api/errors'
import { careersService } from '@/services/careers.service'
import { renderRoute } from '@/test/renderWithProviders'
import CareerRecommendationsPage from './index'

describe('CareerRecommendationsPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('shows the best path first with explanation, skills, projects, roadmap and related jobs', async () => {
    vi.spyOn(careersService, 'recommendations').mockResolvedValue(createSampleCareers())
    renderRoute(<CareerRecommendationsPage />)
    expect(await screen.findByRole('heading', { level: 2, name: 'Frontend Developer' })).toBeInTheDocument()
    expect(screen.getByText(/React and TypeScript are the core/)).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Required skills' })).toHaveTextContent('Testing (missing)')
    expect(screen.getByRole('region', { name: 'Suggested projects' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Learning roadmap' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Frontend Developer' })).toHaveAttribute('href', '/job-matcher/sample-job-1')
  })

  it('switches paths with tabs', async () => {
    vi.spyOn(careersService, 'recommendations').mockResolvedValue(createSampleCareers())
    renderRoute(<CareerRecommendationsPage />)
    await userEvent.click(await screen.findByRole('tab', { name: /Full Stack Engineer/ }))
    expect(screen.getByRole('heading', { level: 2, name: 'Full Stack Engineer' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Missing skills' })).toHaveTextContent('PostgreSQL')
  })

  it('compares paths in an accessible table', async () => {
    vi.spyOn(careersService, 'recommendations').mockResolvedValue(createSampleCareers())
    renderRoute(<CareerRecommendationsPage />)
    const table = await screen.findByRole('table', { name: 'Comparison of recommended career paths' })
    expect(within(table).getByRole('columnheader', { name: 'QA Automation Engineer' })).toBeInTheDocument()
    expect(within(table).getByRole('row', { name: /Suitability 88% 79% 62%/ })).toBeInTheDocument()
  })

  it('shows an empty state and an error state', async () => {
    vi.spyOn(careersService, 'recommendations').mockResolvedValueOnce([])
    const { unmount } = renderRoute(<CareerRecommendationsPage />)
    expect(await screen.findByText('No recommendations yet')).toBeInTheDocument()
    unmount()
    vi.spyOn(careersService, 'recommendations').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<CareerRecommendationsPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is not connected')
  })
})
