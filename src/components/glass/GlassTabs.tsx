import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface GlassTab {
  id: string
  label: ReactNode
  /** Plain-text name for assistive tech when label is not plain text. */
  ariaLabel?: string
}

interface GlassTabsProps {
  tabs: GlassTab[]
  value: string
  onChange: (id: string) => void
  'aria-label': string
  /** Content of the active tab panel. */
  children: ReactNode
  className?: string
  tabListClassName?: string
}

/** Tabs following the ARIA tabs pattern: arrow keys move and activate, Home/End jump. */
export function GlassTabs({ tabs, value, onChange, children, className, tabListClassName, ...rest }: GlassTabsProps) {
  const uid = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const index = tabs.findIndex((t) => t.id === value)
    let next = -1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % tabs.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    if (next < 0) return
    e.preventDefault()
    const target = tabs[next]
    if (target) {
      onChange(target.id)
      refs.current[next]?.focus()
    }
  }

  return (
    <div className={className}>
      <div role="tablist" aria-label={rest['aria-label']} className={cn('glass-tabs', tabListClassName)}>
        {tabs.map((tab, i) => {
          const selected = tab.id === value
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el
              }}
              id={`${uid}-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              aria-label={tab.ariaLabel}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={onKeyDown}
              className="glass-tab"
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${value}`} tabIndex={0} className="mt-5 outline-offset-4">
        {children}
      </div>
    </div>
  )
}
