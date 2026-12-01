/** Central REST route table for the NestJS backend. Paths are relative to the Axios baseURL. */
export const endpoints = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    google: '/auth/google',
  },
  user: { profile: '/users/me', avatar: '/users/me/avatar' },
  settings: {
    root: '/settings',
    privacy: '/settings/privacy',
    password: '/settings/password',
    google: '/settings/google',
    session: (id: string) => `/settings/sessions/${id}`,
    otherSessions: '/settings/sessions/others',
    dataExport: '/settings/data-export',
    account: '/settings/account',
  },
  dashboard: { overview: '/dashboard' },
  resumes: {
    list: '/resumes',
    detail: (id: string) => `/resumes/${id}`,
    analysis: (id: string) => `/resumes/${id}/analysis`,
  },
  jobs: {
    search: '/jobs',
    detail: (id: string) => `/jobs/${id}`,
    matches: '/jobs/matches',
    save: (id: string) => `/jobs/${id}/save`,
  },
  skillGap: { report: '/skill-gap', progress: '/skill-gap/progress' },
  improvement: {
    content: (resumeId: string) => `/resumes/${resumeId}/content`,
    suggest: '/resume-improvement/suggestions',
  },
  careers: { recommendations: '/careers/recommendations' },
  applications: {
    list: '/applications',
    detail: (id: string) => `/applications/${id}`,
  },
} as const
