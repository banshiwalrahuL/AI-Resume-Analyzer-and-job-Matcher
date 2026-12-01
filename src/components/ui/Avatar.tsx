import { cn } from '@/utils/cn'

interface AvatarProps {
  name: string
  src?: string
  className?: string
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

/** Profile photo with an initials fallback. Decorative; the person's name appears next to it. */
export function Avatar({ name, src, className }: AvatarProps) {
  return src ? (
    <img src={src} alt="" className={cn('size-24 rounded-full border border-white/25 object-cover', className)} />
  ) : (
    <span aria-hidden="true" className={cn('grid size-24 place-items-center rounded-full border border-white/25 bg-gradient-to-b from-white/25 to-white/8 text-2xl font-semibold', className)}>
      {initials(name)}
    </span>
  )
}
