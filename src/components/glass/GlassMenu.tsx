import { AnimatePresence, motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/utils/cn'
import { dropdownReveal } from '@/utils/motion'

export interface GlassMenuItem {
  label: string
  icon?: LucideIcon
  /** Navigates when set; otherwise onSelect runs. */
  to?: string
  onSelect?: () => void
  danger?: boolean
}

export interface GlassMenuProps {
  /** Content of the trigger button (avatar, label...). */
  trigger: ReactNode
  /**
   * Accessible name for the trigger. Leave unset when the trigger's own visible text should name it
   * (preferred: the name then always contains the visible label, WCAG 2.5.3).
   */
  triggerLabel?: string
  /** Accessible name for the menu itself. */
  menuLabel: string
  items: GlassMenuItem[]
  /** Optional non-interactive header, e.g. the signed-in user's name and email. */
  header?: ReactNode
  className?: string
}

/** Action menu following the ARIA menu-button pattern (arrow keys, Home/End, Escape, Tab to leave). */
export function GlassMenu({ trigger, triggerLabel, menuLabel, items, header, className }: GlassMenuProps) {
  const uid = useId()
  const menuId = `${uid}-menu`
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  const menuItems = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])

  useEffect(() => {
    if (!open) return
    menuItems()[0]?.focus()
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const close = (returnFocus = true) => {
    setOpen(false)
    if (returnFocus) triggerRef.current?.focus()
  }

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const els = menuItems()
    const index = els.indexOf(document.activeElement as HTMLElement)
    const focusAt = (i: number) => els[(i + els.length) % els.length]?.focus()
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        focusAt(index + 1)
        break
      case 'ArrowUp':
        e.preventDefault()
        focusAt(index - 1)
        break
      case 'Home':
        e.preventDefault()
        focusAt(0)
        break
      case 'End':
        e.preventDefault()
        focusAt(els.length - 1)
        break
      case 'Escape':
        e.preventDefault()
        close()
        break
      case 'Tab':
        close(false)
        break
    }
  }

  const itemClass = (danger?: boolean) =>
    cn('glass-option w-full text-left', danger && 'text-(--status-danger)')

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={triggerLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault()
            setOpen(true)
          }
        }}
        className="glass-btn glass-btn--ghost h-auto gap-2.5 !rounded-2xl !p-1.5 !pr-3"
      >
        {trigger}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-label={menuLabel}
            onKeyDown={onMenuKeyDown}
            className="glass glass--floating glass-listbox !right-0 !left-auto z-40 w-64 max-w-[calc(100vw-2rem)]"
            variants={dropdownReveal}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {header && <div className="border-b border-white/10 px-3 py-2.5">{header}</div>}
            <div className="pt-1.5">
              {items.map(({ label, icon: Icon, to, onSelect, danger }) => {
                const content = (
                  <>
                    <span className="flex items-center gap-2.5">
                      {Icon && <Icon className="size-4" aria-hidden="true" />}
                      {label}
                    </span>
                  </>
                )
                return to ? (
                  <Link key={label} to={to} role="menuitem" tabIndex={-1} className={itemClass(danger)} onClick={() => close(false)}>
                    {content}
                  </Link>
                ) : (
                  <button
                    key={label}
                    type="button"
                    role="menuitem"
                    tabIndex={-1}
                    className={itemClass(danger)}
                    onClick={() => {
                      close(false)
                      onSelect?.()
                    }}
                  >
                    {content}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
