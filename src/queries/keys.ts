import type { JobSearchQuery } from '@/types'

/** Query-key factory so cache keys stay consistent across hooks. */
export const queryKeys = {
  profile: ['profile'] as const,
  dashboard: ['dashboard'] as const,
  settings: ['settings'] as const,
  resumes: {
    all: ['resumes'] as const,
    detail: (id: string) => ['resumes', id] as const,
    analysis: (id: string) => ['resumes', id, 'analysis'] as const,
  },
  jobs: {
    all: ['jobs'] as const,
    search: (q: JobSearchQuery) => ['jobs', 'search', q] as const,
    detail: (id: string) => ['jobs', id] as const,
    matches: ['jobs', 'matches'] as const,
  },
  skillGap: (targetRole?: string) => ['skill-gap', targetRole ?? 'default'] as const,
  resumeContent: (resumeId: string) => ['resume-content', resumeId] as const,
  careers: ['careers'] as const,
  applications: ['applications'] as const,
}
