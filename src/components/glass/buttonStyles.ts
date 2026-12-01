import { cn } from '@/utils/cn'

export type GlassButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type GlassButtonSize = 'sm' | 'md' | 'lg'

interface ButtonStyleOptions {
  variant?: GlassButtonVariant
  size?: GlassButtonSize
  className?: string
}

/** Class builder shared by GlassButton and by links that should look like buttons. */
export function glassButtonClass({ variant = 'secondary', size = 'md', className }: ButtonStyleOptions = {}) {
  return cn('glass-btn', `glass-btn--${variant}`, `glass-btn--${size}`, className)
}
