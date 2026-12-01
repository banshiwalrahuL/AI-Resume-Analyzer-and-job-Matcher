import type { ComponentType, HTMLAttributes, Ref } from 'react'
import { cn } from '@/utils/cn'

export type GlassPanelVariant = 'primary' | 'secondary' | 'floating' | 'light'

const paddingClass = {
  none: '',
  sm: 'p-3',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-8',
} as const

export interface GlassPanelProps extends HTMLAttributes<HTMLElement> {
  /** primary: main surfaces. secondary: nested panels. floating: overlays and nav. light: list items and cards. */
  variant?: GlassPanelVariant
  as?: 'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'nav' | 'li'
  padding?: keyof typeof paddingClass
  /** Adds a hover lift for cards that act as a click target. */
  interactive?: boolean
  ref?: Ref<HTMLElement>
}

export function GlassPanel({
  variant = 'primary',
  as = 'div',
  padding = 'md',
  interactive = false,
  className,
  ref,
  ...props
}: GlassPanelProps) {
  // `as` is restricted to HTML element tags above, so this cast is safe.
  const Tag = as as unknown as ComponentType<HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> }>
  return (
    <Tag
      ref={ref}
      className={cn('glass', `glass--${variant}`, interactive && 'glass--interactive', paddingClass[padding], className)}
      {...props}
    />
  )
}
