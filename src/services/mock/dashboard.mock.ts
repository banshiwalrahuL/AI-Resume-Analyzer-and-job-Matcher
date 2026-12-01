import { createSampleDashboard } from '@/mocks/dashboard'
import type { DashboardService } from '@/types'

/**
 * MOCK SERVICE. Implements the same contract as `dashboardApi` but returns labelled sample data.
 * Only selectable in development builds (see `isMockDataEnabled`).
 */
export const mockDashboardService: DashboardService = {
  getOverview: () => new Promise((resolve) => window.setTimeout(() => resolve(createSampleDashboard()), 450)),
}
