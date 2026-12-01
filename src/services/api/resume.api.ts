import type { Resume, ResumeAnalysis, ResumeService } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

export const resumeApi: ResumeService = {
  list: () => apiClient.get<Resume[]>(endpoints.resumes.list).then((r) => r.data),
  get: (id) => apiClient.get<Resume>(endpoints.resumes.detail(id)).then((r) => r.data),
  upload: (file, onProgress) => {
    const form = new FormData()
    form.append('file', file)
    return apiClient
      .post<Resume>(endpoints.resumes.list, form, {
        onUploadProgress: (e) => onProgress?.(e.total ? Math.round((e.loaded / e.total) * 100) : 0),
      })
      .then((r) => r.data)
  },
  getAnalysis: (id) => apiClient.get<ResumeAnalysis>(endpoints.resumes.analysis(id)).then((r) => r.data),
}
