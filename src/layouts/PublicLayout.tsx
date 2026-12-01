import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { RouteFallback } from '@/components/common/RouteFallback'
import { SkipLink } from '@/components/common/SkipLink'
import { PublicFooter } from '@/components/layout/PublicFooter'
import { PublicHeader } from '@/components/layout/PublicHeader'
import { useHashScroll } from '@/hooks/useHashScroll'

export function PublicLayout() {
  useHashScroll()
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <PublicHeader />
      <main id="main" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  )
}
