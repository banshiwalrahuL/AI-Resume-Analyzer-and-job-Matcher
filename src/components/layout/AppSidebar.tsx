import { GlassNav } from '@/components/glass'
import { Logo } from '@/components/common/Logo'
import { paths } from '@/routes/paths'
import { appNavItems } from './navItems'

/**
 * Floating glass navigation. Full width on desktop, icon rail on tablet.
 * Mobile uses MobileNavDrawer instead.
 */
export function AppSidebar() {
  return (
    <>
      <aside className="fixed inset-y-4 left-4 z-30 hidden w-64 lg:block">
        <GlassNav
          aria-label="Main navigation"
          items={appNavItems}
          className="h-full"
          header={<Logo to={paths.dashboard} className="px-2 pt-2 pb-1" />}
        />
      </aside>
      <aside className="fixed inset-y-4 left-4 z-30 hidden w-[4.5rem] md:block lg:hidden">
        <GlassNav
          aria-label="Main navigation"
          items={appNavItems}
          compact
          className="h-full"
          header={<Logo to={paths.dashboard} iconOnly className="justify-center pt-2 pb-1" />}
        />
      </aside>
    </>
  )
}
