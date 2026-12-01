import type { ApplicationsService, JobApplication } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

export const applicationsApi: ApplicationsService = {
  list: () => apiClient.get<JobApplication[]>(endpoints.applications.list).then((r) => r.data),
  create: (body) => apiClient.post<JobApplication>(endpoints.applications.list, body).then((r) => r.data),
  update: (id, body) => apiClient.patch<JobApplication>(endpoints.applications.detail(id), body).then((r) => r.data),
  remove: (id) => apiClient.delete<void>(endpoints.applications.detail(id)).then(() => undefined),
}
