import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '@/utils/cn'
import { dropdownReveal } from '@/utils/motion'

export interface DropdownOption {
  value: string
  label: string
  disabled?: boolean
}

export interface GlassDropdownProps {
  label: string
  options: DropdownOption[]
  value: string | null
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

/**
 * Select-style dropdown following the ARIA "select-only combobox" pattern:
 * focus stays on the trigger and the highlighted option is exposed via aria-activedescendant.
 */
export function GlassDropdown({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  className,
}: GlassDropdownProps) {
  const uid = useId()
  const labelId = `${uid}-label`
  const triggerId = `${uid}-trigger`
  const listId = `${uid}-list`
  const optionId = (i: number) => `${uid}-option-${i}`

  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const selected = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const openList = () => {
    const selectedIndex = options.findIndex((o) => o.value === value)
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0)
    setOpen(true)
  }

  const move = (delta: number) => {
    const count = options.length
    for (let step = 1; step <= count; step++) {
      const next = (activeIndex + delta * step + count * step) % count
      if (!options[next]?.disabled) return setActiveIndex(next)
    }
  }

  const commit = (index: number) => {
    const option = options[index]
    if (!option || option.disabled) return
    onChange(option.value)
    setOpen(false)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault()
        if (!open) openList()
        else move(e.key === 'ArrowDown' ? 1 : -1)
        break
      case 'Home':
      case 'End':
        if (open) {
          e.preventDefault()
          setActiveIndex(e.key === 'Home' ? 0 : options.length - 1)
        }
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (open) commit(activeIndex)
        else openList()
        break
      case 'Escape':
        if (open) {
          e.preventDefault()
          setOpen(false)
        }
        break
      case 'Tab':
        setOpen(false)
        break
    }
  }

  return (
    <div ref={rootRef} className={cn('relative flex flex-col gap-1.5', className)}>
      <span id={labelId} className="text-sm font-medium text-(--text-primary)">
        {label}
      </span>
      <button
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${triggerId}`}
        aria-activedescendant={open ? optionId(activeIndex) : undefined}
        className="glass-field__control cursor-pointer text-left"
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span className={cn('flex-1 truncate text-base', !selected && 'text-muted')}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          className={cn('text-muted size-4 shrink-0 transition-transform', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-labelledby={labelId}
            className="glass glass--floating glass-listbox"
            variants={dropdownReveal}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {options.map((option, i) => (
              // Options are driven by the trigger's aria-activedescendant; they are not individually focusable.
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events
              <li
                key={option.value}
                id={optionId(i)}
                role="option"
                aria-selected={option.value === value}
                aria-disabled={option.disabled || undefined}
                data-active={i === activeIndex}
                className="glass-option"
                onPointerEnter={() => setActiveIndex(i)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => commit(i)}
              >
                {option.label}
                {option.value === value && <Check className="size-4" aria-hidden="true" />}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
