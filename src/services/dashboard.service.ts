import type { DashboardService } from '@/types'
import { dashboardApi } from './api/dashboard.api'
import { mockDashboardService } from './mock/dashboard.mock'

/**
 * UI code imports this; whether data is real or mock is decided here and nowhere else.
 * The condition is written inline (not behind a helper) so the bundler can fold it to `false`
 * in production builds and drop the mock service and its sample data entirely.
 */
export const dashboardService: DashboardService =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_DATA === 'true' ? mockDashboardService : dashboardApi
