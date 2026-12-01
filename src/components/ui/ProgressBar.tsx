import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface ProgressBarProps {
  /** 0-100 */
  value: number
  label: string
  className?: string
  tone?: 'accent' | 'warm'
}

/** Accessible progress bar that animates to its value once in view. */
export function ProgressBar({ value, label, className, tone = 'accent' }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      className={cn('h-2 overflow-hidden rounded-full bg-white/12', className)}
    >
      <motion.div
        className={cn(
          'h-full rounded-full',
          tone === 'accent' ? 'bg-gradient-to-r from-[#86eaee] to-[#22b6c5]' : 'bg-gradient-to-r from-[#ffd48a] to-[#d9a04e]',
        )}
        initial={{ width: 0 }}
        whileInView={{ width: `${clamped}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
