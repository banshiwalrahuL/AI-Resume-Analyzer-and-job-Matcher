import type { SkillGapService } from '@/types'
import { skillGapApi } from './api/skillGap.api'
import { mockSkillGapService } from './mock/skillGap.mock'

/** Inline DEV condition so production builds drop the mock service (see dashboard.service.ts). */
export const skillGapService: SkillGapService =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_DATA === 'true' ? mockSkillGapService : skillGapApi
