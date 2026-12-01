import { Reveal } from '@/components/common/Reveal'

interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="text-on-wallpaper mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium tracking-wider text-(--color-accent-400) uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description && <p className="text-secondary mt-4 text-base leading-relaxed text-pretty sm:text-lg">{description}</p>}
    </Reveal>
  )
}
