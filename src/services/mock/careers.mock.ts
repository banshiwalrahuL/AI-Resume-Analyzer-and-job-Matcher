import { createSampleCareers } from '@/mocks/careers'
import type { CareersService } from '@/types'

/** MOCK SERVICE. Same contract as `careersApi`. Development builds only (see careers.service.ts). */
export const mockCareersService: CareersService = {
  recommendations: () => new Promise((resolve) => window.setTimeout(() => resolve(createSampleCareers()), 400)),
}
