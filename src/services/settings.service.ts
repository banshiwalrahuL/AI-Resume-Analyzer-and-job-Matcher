import type { SettingsService } from '@/types'
import { settingsApi } from './api/settings.api'
import { mockSettingsService } from './mock/settings.mock'

/** Inline DEV condition so production builds drop the mock service (see dashboard.service.ts). */
export const settingsService: SettingsService =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_DATA === 'true' ? mockSettingsService : settingsApi
