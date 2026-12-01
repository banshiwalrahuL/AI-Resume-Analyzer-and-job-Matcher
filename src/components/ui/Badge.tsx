import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

const tones = {
  accent: 'bg-[#46d4dc]/18 text-(--color-accent-400)',
  neutral: 'bg-white/10 text-(--text-secondary)',
  warm: 'bg-[#d9a04e]/20 text-[#ffd9a0]',
  danger: 'bg-[#ff6b6b]/18 text-[#ffc2c2]',
} as const

export function Badge({ tone = 'neutral', children, className }: { tone?: keyof typeof tones; children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium', tones[tone], className)}>{children}</span>
}
