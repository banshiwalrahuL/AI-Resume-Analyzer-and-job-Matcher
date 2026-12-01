import type { ResumeService } from '@/types'
import { resumeApi } from './api/resume.api'
import { mockResumeService } from './mock/resumes.mock'

/** Inline DEV condition so production builds drop the mock service (see dashboard.service.ts). */
export const resumeService: ResumeService =
  import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_DATA === 'true' ? mockResumeService : resumeApi
