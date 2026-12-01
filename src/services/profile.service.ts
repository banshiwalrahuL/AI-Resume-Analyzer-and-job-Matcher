import type { ProfileService } from '@/types'
import { userApi } from './api/user.api'
import { mockProfileService } from './mock/profile.mock'

/** Inline DEV condition so production builds drop the mock service (see dashboard.service.ts). */
export const profileService: ProfileService =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_DATA === 'true' ? mockProfileService : userApi
