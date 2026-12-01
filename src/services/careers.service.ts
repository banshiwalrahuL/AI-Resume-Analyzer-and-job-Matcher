import type { CareersService } from '@/types'
import { careersApi } from './api/careers.api'
import { mockCareersService } from './mock/careers.mock'

/** Inline DEV condition so production builds drop the mock service (see dashboard.service.ts). */
export const careersService: CareersService =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_DATA === 'true' ? mockCareersService : careersApi
