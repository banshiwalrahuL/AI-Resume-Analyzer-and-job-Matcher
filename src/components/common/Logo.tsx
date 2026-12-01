import { Link } from 'react-router'
import { BRAND_NAME } from '@/constants/brand'
import { paths } from '@/routes/paths'
import { cn } from '@/utils/cn'

/** Glass droplet mark with the product wordmark. */
export function Logo({ className, to = paths.landing, iconOnly = false }: { className?: string; to?: string; iconOnly?: boolean }) {
  return (
    <Link to={to} className={cn('inline-flex items-center gap-2.5 rounded-xl font-semibold tracking-tight', className)}>
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-[12px] border border-white/40 bg-gradient-to-b from-[#86eaee] to-[#22b6c5] shadow-[inset_0_1px_0_rgb(255_255_255/0.75),0_6px_16px_rgb(31_181_196/0.35)]"
      >
        <svg viewBox="0 0 24 24" className="size-5 text-(--color-ink-950)" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c3.5 4.2 6 7.1 6 10.3A6 6 0 0 1 6 13.3C6 10.1 8.5 7.2 12 3Z" />
          <path d="M9.5 14.2a2.6 2.6 0 0 0 2.5 2" />
        </svg>
      </span>
      <span className={iconOnly ? 'sr-only' : 'text-lg'}>{BRAND_NAME}</span>
    </Link>
  )
}
