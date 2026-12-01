import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { Logo } from '@/components/common/Logo'
import { RouteFallback } from '@/components/common/RouteFallback'

/** Centered shell shared by login, registration and password recovery. */
export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col px-4 py-6 sm:px-8">
      <header>
        <Logo className="text-on-wallpaper" />
      </header>
      <main id="main" className="flex flex-1 items-center justify-center py-8">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}
