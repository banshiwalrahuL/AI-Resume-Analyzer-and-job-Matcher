import type { DashboardData, DashboardService } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

export const dashboardApi: DashboardService = {
  getOverview: () => apiClient.get<Omit<DashboardData, 'isSample'>>(endpoints.dashboard.overview).then((r) => ({ ...r.data, isSample: false })),
}
