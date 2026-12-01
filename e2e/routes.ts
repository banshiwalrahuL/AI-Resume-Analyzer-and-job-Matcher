/** Routes covered by the responsive and accessibility suites. */
export const publicRoutes = ['/', '/login', '/register', '/forgot-password', '/reset-password?token=e2e-token']

/** Authenticated pages. Need VITE_DEV_AUTH_BYPASS and VITE_USE_MOCK_DATA on the server (E2E_APP_PAGES=true). */
export const appRoutes = [
  '/dashboard',
  '/resume-analyzer',
  '/resume-analyzer/sample-resume-3',
  '/resume-analyzer/sample-resume-3/results',
  '/job-matcher',
  '/job-matcher/sample-job-1',
  '/skill-gap',
  '/resume-improvement',
  '/career-recommendations',
  '/application-tracker',
  '/profile',
  '/settings',
]

export const includeAppPages = process.env.E2E_APP_PAGES === 'true'
export const routes = includeAppPages ? [...publicRoutes, ...appRoutes] : publicRoutes

export const viewports = [
  { name: '1920', width: 1920, height: 1080 },
  { name: '1440', width: 1440, height: 900 },
  { name: '1366', width: 1366, height: 768 },
  { name: '1024', width: 1024, height: 768 },
  { name: '768', width: 768, height: 1024 },
  { name: '390', width: 390, height: 844 },
  { name: '375', width: 375, height: 667 },
] as const
