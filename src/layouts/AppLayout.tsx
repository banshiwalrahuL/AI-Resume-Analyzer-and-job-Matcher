import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { RouteFallback } from '@/components/common/RouteFallback'
import { SkipLink } from '@/components/common/SkipLink'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { MobileNavDrawer } from '@/components/layout/MobileNavDrawer'
import { Topbar } from '@/components/layout/Topbar'
import { useUiStore } from '@/store/ui.store'

/** Authenticated shell: floating navigation, top bar and the routed page. */
export function AppLayout() {
  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen)
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen)

  return (
    <div className="min-h-screen">
      <SkipLink />
      <AppSidebar />
      <MobileNavDrawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <div className="md:pl-[6.5rem] lg:pl-[18rem]">
        <Topbar onOpenNav={() => setMobileNavOpen(true)} />
        <main id="main" className="px-4 pt-4 pb-12 sm:px-6 lg:px-8">
          <Suspense fallback={<RouteFallback />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
