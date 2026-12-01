import { cloneElement, useEffect, useId, useState, type ReactElement } from 'react'

export interface GlassTooltipProps {
  content: string
  side?: 'top' | 'bottom'
  /** A single focusable element. The tooltip is linked to it with aria-describedby. */
  children: ReactElement<{ 'aria-describedby'?: string }>
}

export function GlassTooltip({ content, side = 'top', children }: GlassTooltipProps) {
  const id = useId()
  const [open, setOpen] = useState(false)

  // WCAG 1.4.13: dismissible without moving pointer or focus.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {cloneElement(children, { 'aria-describedby': id })}
      <span id={id} role="tooltip" data-side={side} data-open={open} className="glass-tooltip">
        {content}
      </span>
    </span>
  )
}
