import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore } from '@/store/auth.store'
import { isDevAuthBypassEnabled } from '@/utils/devFlags'
import { paths } from './paths'

/**
 * Gate for authenticated pages. Real session creation arrives with the NestJS integration;
 * until then the store stays unauthenticated and visitors are sent to the login page.
 */
export function ProtectedRoute() {
  const status = useAuthStore((s) => s.status)
  const location = useLocation()

  if (status === 'authenticated' || isDevAuthBypassEnabled()) return <Outlet />
  return <Navigate to={paths.login} replace state={{ from: location.pathname }} />
}
