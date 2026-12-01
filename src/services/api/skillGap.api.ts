import type { SkillGapReport, SkillGapService } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

export const skillGapApi: SkillGapService = {
  getReport: (targetRole) => apiClient.get<SkillGapReport>(endpoints.skillGap.report, { params: { targetRole } }).then((r) => r.data),
  updateProgress: (targetRole, skill, progressPercent) =>
    apiClient.patch<void>(endpoints.skillGap.progress, { targetRole, skill, progressPercent }).then(() => undefined),
}
