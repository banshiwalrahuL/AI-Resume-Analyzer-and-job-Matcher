import { screen } from '@testing-library/react'
import { createSampleDashboard } from '@/mocks/dashboard'
import { ApiError } from '@/services/api/errors'
import { dashboardService } from '@/services/dashboard.service'
import { renderRoute } from '@/test/renderWithProviders'
import DashboardPage from './index'

describe('DashboardPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('shows a loading state, then all eight widgets', async () => {
    vi.spyOn(dashboardService, 'getOverview').mockResolvedValue(createSampleDashboard())
    renderRoute(<DashboardPage />)
    expect(screen.getByRole('status', { name: 'Loading dashboard' })).toBeInTheDocument()
    expect(await screen.findByRole('heading', { level: 2, name: 'Resume score' })).toBeInTheDocument()
    for (const name of ['Job matches', 'Skills overview', 'Profile completion', 'Recent resume analysis', 'Recommended jobs', 'Application activity', 'AI recommendations']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { level: 1, name: 'Your Career Dashboard' })).toBeInTheDocument()
  })

  it('labels sample data clearly', async () => {
    vi.spyOn(dashboardService, 'getOverview').mockResolvedValue(createSampleDashboard())
    renderRoute(<DashboardPage />)
    expect(await screen.findByText(/You are viewing sample data/)).toBeInTheDocument()
  })

  it('shows an honest error state with retry when the API fails', async () => {
    vi.spyOn(dashboardService, 'getOverview').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<DashboardPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is not connected')
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })
})
