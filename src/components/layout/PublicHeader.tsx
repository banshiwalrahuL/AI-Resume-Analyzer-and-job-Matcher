import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Logo } from '@/components/common/Logo'
import { glassButtonClass } from '@/components/glass'
import { paths } from '@/routes/paths'

const links = [
  { to: `${paths.landing}#features`, label: 'Features' },
  { to: `${paths.landing}#how-it-works`, label: 'How it works' },
  { to: `${paths.landing}#benefits`, label: 'Benefits' },
]

/** Floating glass header for public pages, collapsing to a menu on small screens. */
export function PublicHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-3 z-40 px-3 sm:top-4 sm:px-6">
      <div className="glass glass--floating glass-nav mx-auto max-w-6xl !rounded-[22px] !p-2 pl-4">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="glass-nav__link !min-h-10 !rounded-xl">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to={paths.login} className={glassButtonClass({ variant: 'ghost', size: 'sm', className: 'hidden sm:inline-flex' })}>
              Log in
            </Link>
            <Link to={paths.register} className={glassButtonClass({ variant: 'primary', size: 'sm' })}>
              Get started
            </Link>
            <button
              type="button"
              className="glass-btn glass-btn--ghost size-10 !p-0 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="mt-2 flex flex-col gap-1 border-t border-white/10 pt-2 md:hidden">
            {[...links, { to: paths.login, label: 'Log in' }].map((link) => (
              <Link key={link.to} to={link.to} className="glass-nav__link" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
