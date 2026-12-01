import { screen } from '@testing-library/react'
import { createSampleJobs } from '@/mocks/jobs'
import { ApiError } from '@/services/api/errors'
import { jobsService } from '@/services/jobs.service'
import { renderRoute } from '@/test/renderWithProviders'
import JobDetailsPage from './index'

const sampleJobs = createSampleJobs()
const route = { path: '/job-matcher/:jobId', initialEntry: '/job-matcher/sample-job-1' }

describe('JobDetailsPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('shows description, matching and missing skills, explanation and the apply action', async () => {
    vi.spyOn(jobsService, 'get').mockResolvedValue(sampleJobs[0]!)
    renderRoute(<JobDetailsPage />, route)
    expect(await screen.findByRole('heading', { level: 1, name: 'Frontend Developer' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Matching skills' })).toHaveTextContent('React')
    expect(screen.getByRole('region', { name: 'Missing skills' })).toHaveTextContent('Testing')
    expect(screen.getByRole('region', { name: 'Match explanation' })).toHaveTextContent('Testing is the main gap')
    expect(screen.getByRole('region', { name: 'Job description' })).toHaveTextContent('sample listing')
    expect(screen.getByRole('link', { name: /Apply on external site for Frontend Developer/ })).toHaveAttribute('href', 'https://example.com/sample-job-1')
    expect(screen.getByRole('link', { name: 'See how to close the skill gap' })).toHaveAttribute('href', '/skill-gap')
  })

  it('shows an error state when the job cannot be loaded', async () => {
    vi.spyOn(jobsService, 'get').mockRejectedValue(new ApiError({ statusCode: 404, message: 'Job not found.' }))
    renderRoute(<JobDetailsPage />, route)
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is not connected')
  })
})
