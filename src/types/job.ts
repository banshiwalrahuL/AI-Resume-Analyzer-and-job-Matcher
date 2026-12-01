import type { Paginated } from './api'

export type JobType = 'full-time' | 'part-time' | 'internship' | 'contract'
export type JobLocationMode = 'remote' | 'hybrid' | 'onsite'

export interface Job {
  id: string
  title: string
  company: string
  location: string
  locationMode: JobLocationMode
  type: JobType
  experience: string
  salary?: { min: number; max: number; currency: string; period: 'year' | 'month' }
  description?: string
  requiredSkills: string[]
  postedAt: string
  source: string
  applyUrl: string
  saved: boolean
}

export interface JobMatch extends Job {
  matchPercent: number
  matchingSkills: string[]
  missingSkills: string[]
  explanation: string
}

export interface JobSearchQuery {
  q?: string
  title?: string
  location?: string
  experience?: string
  minSalary?: number
  locationMode?: JobLocationMode
  type?: JobType
  skills?: string[]
  page?: number
  pageSize?: number
}

/** Contract implemented by both the REST service and the labelled mock service. */
export interface JobsService {
  search: (query: JobSearchQuery) => Promise<Paginated<JobMatch>>
  get: (id: string) => Promise<JobMatch>
  setSaved: (id: string, saved: boolean) => Promise<JobMatch>
}
