import { CircleCheck, Info, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Tone = 'error' | 'success' | 'info'

const toneStyles: Record<Tone, string> = {
  error: 'border-[#ff9a9a]/40 bg-[#ff6b6b]/12 text-[#ffd6d6]',
  success: 'border-[#7ee2b0]/40 bg-[#3ecf8e]/12 text-[#d3f7e6]',
  info: 'border-white/20 bg-[rgb(11_17_30/0.65)] text-(--text-primary)',
}

const icons = { error: TriangleAlert, success: CircleCheck, info: Info } as const

/** Inline form-level message. Errors are announced assertively; other tones politely. */
export function FormStatus({ tone, children }: { tone: Tone; children: ReactNode }) {
  const Icon = icons[tone]
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm leading-relaxed backdrop-blur-md', toneStyles[tone])}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
