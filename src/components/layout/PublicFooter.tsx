import { Link } from 'react-router'
import { Logo } from '@/components/common/Logo'
import { BRAND_TAGLINE, SCORE_DISCLAIMER } from '@/constants/brand'
import { paths } from '@/routes/paths'

export function PublicFooter() {
  return (
    <footer className="px-4 pt-10 pb-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-white/15 pt-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-3">
          <Logo />
          <p className="text-secondary text-sm">{BRAND_TAGLINE}</p>
          <p className="text-muted text-xs leading-relaxed">{SCORE_DISCLAIMER}</p>
        </div>
        <nav aria-label="Footer" className="text-secondary flex gap-8 text-sm">
          <ul className="space-y-2">
            <li>
              <Link className="hover:text-(--text-primary)" to={`${paths.landing}#features`}>Features</Link>
            </li>
            <li>
              <Link className="hover:text-(--text-primary)" to={`${paths.landing}#how-it-works`}>How it works</Link>
            </li>
          </ul>
          <ul className="space-y-2">
            <li>
              <Link className="hover:text-(--text-primary)" to={paths.login}>Log in</Link>
            </li>
            <li>
              <Link className="hover:text-(--text-primary)" to={paths.register}>Create account</Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
