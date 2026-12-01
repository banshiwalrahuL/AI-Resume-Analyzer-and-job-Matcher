import { Eye, Gauge, GraduationCap, ShieldCheck, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/landing/SectionHeading'
import { GlassPanel } from '@/components/glass'
import { SCORE_DISCLAIMER } from '@/constants/brand'

const benefits: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Eye, title: 'Explainable results', description: 'Every score and match comes with the reasons behind it, so you know what to change.' },
  { icon: GraduationCap, title: 'A clear next step', description: 'Skill gaps turn into a prioritized learning roadmap instead of a vague to-do list.' },
  { icon: Gauge, title: 'Honest estimates', description: SCORE_DISCLAIMER },
  { icon: ShieldCheck, title: 'Your data, your control', description: 'Export your data or delete your account from Settings at any time.' },
]

export function Benefits() {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24">
      <SectionHeading id="benefits-title" eyebrow="Benefits" title="Built to be useful, not just impressive" />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, description }, i) => (
          <Reveal key={title} delay={i * 0.06}>
            <GlassPanel variant="light" padding="lg" className="h-full">
              <Icon className="size-6 text-(--color-accent-400)" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="text-secondary mt-2 text-sm leading-relaxed">{description}</p>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
