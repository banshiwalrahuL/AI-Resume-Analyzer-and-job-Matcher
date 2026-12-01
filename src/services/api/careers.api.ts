import type { CareerPath, CareersService } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

export const careersApi: CareersService = {
  recommendations: () => apiClient.get<CareerPath[]>(endpoints.careers.recommendations).then((r) => r.data),
}
