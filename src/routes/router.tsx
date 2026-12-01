import type { ComponentType } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'
import { AppLayout } from '@/layouts/AppLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { PublicLayout } from '@/layouts/PublicLayout'
import { RouteErrorFallback } from '@/components/common/RouteErrorFallback'
import { RouteFallback } from '@/components/common/RouteFallback'
import { paths } from './paths'
import { ProtectedRoute } from './ProtectedRoute'

/** Code-split a page: the chunk loads only when its route is visited. */
const page = (load: () => Promise<{ default: ComponentType }>) => ({
  lazy: async () => ({ Component: (await load()).default }),
})

const publicRoutes: RouteObject[] = [{ index: true, ...page(() => import('@/pages/Landing')) }]

const authRoutes: RouteObject[] = [
  { path: paths.login, ...page(() => import('@/pages/Login')) },
  { path: paths.register, ...page(() => import('@/pages/Register')) },
  { path: paths.forgotPassword, ...page(() => import('@/pages/ForgotPassword')) },
  { path: paths.resetPassword, ...page(() => import('@/pages/ResetPassword')) },
]

const appRoutes: RouteObject[] = [
  { path: paths.dashboard, ...page(() => import('@/pages/Dashboard')) },
  { path: paths.resumeAnalyzer, ...page(() => import('@/pages/ResumeAnalyzer')) },
  { path: paths.resumeDetails(), ...page(() => import('@/pages/ResumeDetails')) },
  { path: paths.resumeResults(), ...page(() => import('@/pages/ResumeResults')) },
  { path: paths.jobMatcher, ...page(() => import('@/pages/JobMatcher')) },
  { path: paths.jobDetails(), ...page(() => import('@/pages/JobDetails')) },
  { path: paths.skillGap, ...page(() => import('@/pages/SkillGap')) },
  { path: paths.resumeImprovement, ...page(() => import('@/pages/ResumeImprovement')) },
  { path: paths.careerRecommendations, ...page(() => import('@/pages/CareerRecommendations')) },
  { path: paths.applicationTracker, ...page(() => import('@/pages/ApplicationTracker')) },
  { path: paths.profile, ...page(() => import('@/pages/Profile')) },
  { path: paths.settings, ...page(() => import('@/pages/Settings')) },
]

/** Development-only routes. The DEV guard lets the bundler drop the page and its chunk from production. */
const devRoutes: RouteObject[] = []
if (import.meta.env.DEV) {
  devRoutes.push({
    path: paths.designSystem,
    Component: PublicLayout,
    children: [{ index: true, ...page(() => import('@/pages/DesignSystem')) }],
  })
}

// BASE_URL can be an absolute URL on deployed previews; only a path is a valid router basename.
const basename = import.meta.env.BASE_URL.startsWith('/') ? import.meta.env.BASE_URL : undefined

export const router = createBrowserRouter(
  [
    {
      errorElement: <RouteErrorFallback />,
      HydrateFallback: RouteFallback,
      children: [
        { path: '/', Component: PublicLayout, children: publicRoutes },
        ...devRoutes,
        { Component: AuthLayout, children: authRoutes },
        { Component: ProtectedRoute, children: [{ Component: AppLayout, children: appRoutes }] },
        { path: '*', ...page(() => import('@/pages/NotFound')) },
      ],
    },
  ],
  { basename },
)
