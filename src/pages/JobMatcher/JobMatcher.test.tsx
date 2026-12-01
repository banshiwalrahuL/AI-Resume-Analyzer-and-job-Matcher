import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createSampleJobs } from '@/mocks/jobs'
import { ApiError } from '@/services/api/errors'
import { jobsService } from '@/services/jobs.service'
import { renderRoute } from '@/test/renderWithProviders'
import JobMatcherPage from './index'

const sampleJobs = createSampleJobs()
const page = (items = sampleJobs.slice(0, 3), total = items.length) => ({ items, total, page: 1, pageSize: 5 })

describe('JobMatcherPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('renders job cards with match, skills, source and an external apply link', async () => {
    vi.spyOn(jobsService, 'search').mockResolvedValue(page())
    renderRoute(<JobMatcherPage />)
    expect(await screen.findByRole('heading', { level: 3, name: 'Frontend Developer' })).toBeInTheDocument()
    expect(screen.getByText('91% match')).toBeInTheDocument()
    expect(screen.getAllByText(/Source: Sample data/).length).toBeGreaterThan(0)
    const apply = screen.getByRole('link', { name: /Apply for Frontend Developer/ })
    expect(apply).toHaveAttribute('target', '_blank')
    expect(apply).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByRole('status', { name: '' })).toBeDefined()
    expect(screen.getByText('3 jobs found')).toBeInTheDocument()
  })

  it('shows salary only when the listing has one and offers the salary filter', async () => {
    vi.spyOn(jobsService, 'search').mockResolvedValue(page([sampleJobs[0]!, sampleJobs[2]!]))
    renderRoute(<JobMatcherPage />)
    await screen.findByText('Frontend Developer')
    expect(screen.getAllByText(/₹/)).toHaveLength(1)
    expect(screen.getByLabelText('Minimum salary (per year)')).toBeInTheDocument()
  })

  it('sends filters from the search bar and skill chips to the service', async () => {
    const search = vi.spyOn(jobsService, 'search').mockResolvedValue(page())
    renderRoute(<JobMatcherPage />)
    await screen.findByText('Frontend Developer')
    await userEvent.type(screen.getByLabelText('Search jobs'), 'react')
    await waitFor(() => expect(search).toHaveBeenLastCalledWith(expect.objectContaining({ q: 'react', page: 1 })))
    await userEvent.type(screen.getByLabelText('Skills'), 'TypeScript')
    await userEvent.click(screen.getByRole('button', { name: 'Add skill filter' }))
    await waitFor(() => expect(search).toHaveBeenLastCalledWith(expect.objectContaining({ skills: ['TypeScript'] })))
    expect(screen.getByRole('button', { name: 'Remove skill TypeScript' })).toBeInTheDocument()
  })

  it('applies the internships filter', async () => {
    const search = vi.spyOn(jobsService, 'search').mockResolvedValue(page())
    renderRoute(<JobMatcherPage />)
    await screen.findByText('Frontend Developer')
    await userEvent.click(screen.getByLabelText('Internships only'))
    await waitFor(() => expect(search).toHaveBeenLastCalledWith(expect.objectContaining({ type: 'internship' })))
  })

  it('shows an empty state that clears filters', async () => {
    vi.spyOn(jobsService, 'search').mockResolvedValue(page([], 0))
    renderRoute(<JobMatcherPage />, { initialEntry: '/?q=zzz' })
    expect(await screen.findByText('No jobs match your filters')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Clear all filters' })).toBeInTheDocument()
  })

  it('shows an honest error with retry when the API fails', async () => {
    vi.spyOn(jobsService, 'search').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<JobMatcherPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is not connected')
  })

  it('paginates', async () => {
    const search = vi.spyOn(jobsService, 'search').mockResolvedValue(page(sampleJobs.slice(0, 5), 8))
    renderRoute(<JobMatcherPage />)
    expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Next' }))
    await waitFor(() => expect(search).toHaveBeenLastCalledWith(expect.objectContaining({ page: 2 })))
  })

  it('toggles saved state through the service', async () => {
    vi.spyOn(jobsService, 'search').mockResolvedValue(page())
    const setSaved = vi.spyOn(jobsService, 'setSaved').mockResolvedValue({ ...sampleJobs[0]!, saved: true })
    renderRoute(<JobMatcherPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Save job: Frontend Developer' }))
    await waitFor(() => expect(setSaved.mock.calls[0]?.slice(0, 2)).toEqual(['sample-job-1', true]))
  })
})
