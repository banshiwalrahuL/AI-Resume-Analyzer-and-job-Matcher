import type { JobMatch, JobSearchQuery, JobsService, Paginated } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

/** Skills are sent as a comma-separated list; the rest map one-to-one to query parameters. */
const toParams = ({ skills, ...rest }: JobSearchQuery) => ({ ...rest, skills: skills?.length ? skills.join(',') : undefined })

export const jobsApi: JobsService = {
  search: (query) => apiClient.get<Paginated<JobMatch>>(endpoints.jobs.search, { params: toParams(query) }).then((r) => r.data),
  get: (id) => apiClient.get<JobMatch>(endpoints.jobs.detail(id)).then((r) => r.data),
  setSaved: (id, saved) =>
    (saved ? apiClient.put<JobMatch>(endpoints.jobs.save(id)) : apiClient.delete<JobMatch>(endpoints.jobs.save(id))).then((r) => r.data),
}

/** Recommended matches for dashboard-style lists. */
export const fetchJobMatches = () => apiClient.get<JobMatch[]>(endpoints.jobs.matches).then((r) => r.data)
