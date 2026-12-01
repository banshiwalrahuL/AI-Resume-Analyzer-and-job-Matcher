export type ApplicationStatus = 'saved' | 'applied' | 'shortlisted' | 'interview' | 'rejected' | 'selected'

export interface ApplicationHistoryEntry {
  status: ApplicationStatus
  /** ISO timestamp of when the application entered this status. */
  at: string
}

export interface JobApplication {
  id: string
  /** Set when the application was created from a job listing. */
  jobId?: string
  jobTitle: string
  company: string
  status: ApplicationStatus
  /** Date only, `YYYY-MM-DD`. */
  appliedAt?: string
  /** Date only, `YYYY-MM-DD`. */
  interviewAt?: string
  notes?: string
  history: ApplicationHistoryEntry[]
}

export type CreateApplicationRequest = Pick<JobApplication, 'jobTitle' | 'company' | 'status'> &
  Partial<Pick<JobApplication, 'jobId' | 'appliedAt' | 'interviewAt' | 'notes'>>

export type UpdateApplicationRequest = Partial<Omit<JobApplication, 'id' | 'history'>>

/** Contract implemented by both the REST service and the labelled mock service. */
export interface ApplicationsService {
  list: () => Promise<JobApplication[]>
  create: (body: CreateApplicationRequest) => Promise<JobApplication>
  update: (id: string, body: UpdateApplicationRequest) => Promise<JobApplication>
  remove: (id: string) => Promise<void>
}
