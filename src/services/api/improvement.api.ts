import type { ImprovementService, ImprovementSuggestion, ResumeContent } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

export const improvementApi: ImprovementService = {
  getContent: (resumeId) => apiClient.get<ResumeContent>(endpoints.improvement.content(resumeId)).then((r) => r.data),
  suggest: (body) => apiClient.post<ImprovementSuggestion[]>(endpoints.improvement.suggest, body).then((r) => r.data),
}
