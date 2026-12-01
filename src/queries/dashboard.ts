import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '@/services/dashboard.service'
import { queryKeys } from './keys'

export const useDashboardQuery = () => useQuery({ queryKey: queryKeys.dashboard, queryFn: dashboardService.getOverview })
