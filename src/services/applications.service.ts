import type { ApplicationsService } from '@/types'
import { applicationsApi } from './api/applications.api'
import { mockApplicationsService } from './mock/applications.mock'

/** Inline DEV condition so production builds drop the mock service (see dashboard.service.ts). */
export const applicationsService: ApplicationsService =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_DATA === 'true' ? mockApplicationsService : applicationsApi
