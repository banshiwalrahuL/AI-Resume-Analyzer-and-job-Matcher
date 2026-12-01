import { FileSearch, Route, Target, Wand2, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/landing/SectionHeading'
import { GlassPanel } from '@/components/glass'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
  points: string[]
}

const features: Feature[] = [
  {
    icon: FileSearch,
    title: 'Resume analysis',
    description: 'Upload a PDF or DOCX and see how your resume reads, section by section.',
    points: ['Overall score and ATS-readiness estimate', 'Skills, experience, education and project review', 'Keyword and formatting feedback'],
  },
  {
    icon: Target,
    title: 'Intelligent job matching',
    description: 'Find roles that fit your skills, with a clear explanation behind every match.',
    points: ['Match percentage for each role', 'Matching and missing skills at a glance', 'Filters for location, experience and work mode'],
  },
  {
    icon: Route,
    title: 'Skill gap analysis',
    description: 'Know exactly what stands between you and the role you want.',
    points: ['Matching, partial and missing skills', 'Priorities with a learning roadmap', 'Progress tracking as you learn'],
  },
  {
    icon: Wand2,
    title: 'AI resume improvement',
    description: 'Get suggestions that sharpen your wording without inventing anything.',
    points: ['Summary, bullet and project rewrites', 'Accept, edit or reject each suggestion', 'Only uses facts already in your resume'],
  },
]

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24">
      <SectionHeading
        id="features-title"
        eyebrow="Features"
        title="Everything between your resume and your next role"
        description="Four connected tools that turn a single resume into a clear plan."
      />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-2">
        {features.map(({ icon: Icon, title, description, points }, i) => (
          <Reveal key={title} delay={(i % 2) * 0.08}>
            <GlassPanel variant="secondary" padding="lg" interactive className="h-full">
              <span className="grid size-11 place-items-center rounded-[14px] border border-white/20 bg-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]" aria-hidden="true">
                <Icon className="size-5 text-(--color-accent-400)" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="text-secondary mt-2 text-sm leading-relaxed">{description}</p>
              <ul className="text-secondary mt-5 space-y-2.5 text-sm">
                {points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-(--color-accent-400)" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
