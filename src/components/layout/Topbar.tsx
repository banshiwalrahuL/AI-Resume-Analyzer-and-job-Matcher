import { Menu } from 'lucide-react'
import { Logo } from '@/components/common/Logo'
import { paths } from '@/routes/paths'
import { UserMenu } from './UserMenu'

export function Topbar({ onOpenNav }: { onOpenNav: () => void }) {
  return (
    <header className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 md:invisible">
        <button type="button" onClick={onOpenNav} aria-label="Open navigation menu" className="glass-btn glass-btn--secondary size-11 !p-0 md:hidden">
          <Menu className="size-5" aria-hidden="true" />
        </button>
        <Logo to={paths.dashboard} className="text-on-wallpaper md:hidden" />
      </div>
      <UserMenu />
    </header>
  )
}
