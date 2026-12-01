import { cn } from '@/utils/cn'

/** Loading placeholder with a soft shimmer (static for reduced motion). */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn('skeleton rounded-lg', className)} />
}
