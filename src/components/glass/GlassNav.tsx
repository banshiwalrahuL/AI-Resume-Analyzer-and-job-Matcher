import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { NavLink } from 'react-router'
import { cn } from '@/utils/cn'
import { springSoft } from '@/utils/motion'

export interface GlassNavItem {
  to: string
  label: string
  icon?: LucideIcon
  end?: boolean
}

export interface GlassNavProps {
  items: GlassNavItem[]
  'aria-label': string
  orientation?: 'vertical' | 'horizontal'
  /** Content above the links (for example the logo). */
  header?: ReactNode
  /** Content below the links. */
  footer?: ReactNode
  /** Hide labels and show icons only (tablet rail). Labels stay available to assistive tech. */
  compact?: boolean
  onNavigate?: () => void
  className?: string
}

export function GlassNav({
  items,
  orientation = 'vertical',
  header,
  footer,
  compact = false,
  onNavigate,
  className,
  ...rest
}: GlassNavProps) {
  const pillId = useId()

  return (
    <nav
      aria-label={rest['aria-label']}
      data-orientation={orientation}
      className={cn('glass glass-nav', orientation === 'vertical' && 'flex flex-col gap-3', className)}
    >
      {header}
      <ul className="glass-nav__list">
        {items.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink to={to} end={end} onClick={onNavigate} className={cn('glass-nav__link', compact && 'justify-center !px-0')} title={compact ? label : undefined}>
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span layoutId={pillId} className="glass-nav__pill" transition={springSoft} aria-hidden="true" />
                  )}
                  {Icon && <Icon className="size-[1.125rem] shrink-0" aria-hidden="true" />}
                  <span className={cn(compact && 'sr-only')}>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
      {footer}
    </nav>
  )
}
