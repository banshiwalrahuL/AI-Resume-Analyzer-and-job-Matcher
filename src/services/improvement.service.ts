import type { ImprovementService } from '@/types'
import { improvementApi } from './api/improvement.api'
import { mockImprovementService } from './mock/improvement.mock'

/** Inline DEV condition so production builds drop the mock service (see dashboard.service.ts). */
export const improvementService: ImprovementService =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_DATA === 'true' ? mockImprovementService : improvementApi
