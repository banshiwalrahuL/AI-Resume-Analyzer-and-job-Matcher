import { createSampleJobs } from '@/mocks/jobs'
import type { JobMatch, JobSearchQuery, JobsService } from '@/types'
import { ApiError } from '../api/errors'

/**
 * MOCK SERVICE. Same contract as `jobsApi`, filtering labelled sample listings in memory.
 * "Saved" state lives only until reload. Development builds only (see jobs.service.ts).
 */
// Created on first use so importing this module has no side effects.
let store: JobMatch[] | undefined
const getJobs = () => (store ??= createSampleJobs())
const delay = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))
const includes = (haystack: string, needle: string) => haystack.toLowerCase().includes(needle.toLowerCase())

function matches(job: JobMatch, q: JobSearchQuery): boolean {
  if (q.q && ![job.title, job.company, ...job.requiredSkills].some((v) => includes(v, q.q!))) return false
  if (q.title && !includes(job.title, q.title)) return false
  if (q.location && !includes(job.location, q.location)) return false
  if (q.experience && job.experience !== q.experience) return false
  if (q.minSalary !== undefined && (!job.salary || job.salary.max < q.minSalary)) return false
  if (q.locationMode && job.locationMode !== q.locationMode) return false
  if (q.type && job.type !== q.type) return false
  if (q.skills?.length && !q.skills.every((s) => job.requiredSkills.some((r) => r.toLowerCase() === s.toLowerCase()))) return false
  return true
}

export const mockJobsService: JobsService = {
  async search(query) {
    await delay(350)
    const { page = 1, pageSize = 5 } = query
    const filtered = getJobs().filter((job) => matches(job, query)).sort((a, b) => b.matchPercent - a.matchPercent)
    return { items: filtered.slice((page - 1) * pageSize, page * pageSize), total: filtered.length, page, pageSize }
  },
  async get(id) {
    await delay(250)
    const job = getJobs().find((j) => j.id === id)
    if (!job) throw new ApiError({ statusCode: 404, message: 'Job not found.' })
    return { ...job }
  },
  async setSaved(id, saved) {
    await delay(200)
    const job = getJobs().find((j) => j.id === id)
    if (!job) throw new ApiError({ statusCode: 404, message: 'Job not found.' })
    job.saved = saved
    return { ...job }
  },
}
