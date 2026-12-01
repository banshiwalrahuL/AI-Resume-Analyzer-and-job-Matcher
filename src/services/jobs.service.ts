import type { JobsService } from '@/types'
import { jobsApi } from './api/jobs.api'
import { mockJobsService } from './mock/jobs.mock'

/** Inline DEV condition so production builds drop the mock service (see dashboard.service.ts). */
export const jobsService: JobsService =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_DATA === 'true' ? mockJobsService : jobsApi
