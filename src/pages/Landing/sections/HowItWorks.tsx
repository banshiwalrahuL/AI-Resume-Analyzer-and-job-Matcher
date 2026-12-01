import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/landing/SectionHeading'
import { GlassPanel } from '@/components/glass'

const steps = [
  { title: 'Upload your resume', description: 'Add a PDF or DOCX. Keep several versions and compare them.' },
  { title: 'Review the analysis', description: 'See your score, detected skills, strengths and what to fix.' },
  { title: 'Match with roles', description: 'Explore jobs ranked by fit and see the skills you are missing.' },
  { title: 'Improve and track', description: 'Apply suggestions, follow your learning plan and track applications.' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24">
      <SectionHeading id="how-title" eyebrow="How it works" title="From upload to offer in four steps" />
      <ol className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.07} className="h-full">
              <GlassPanel variant="light" padding="lg" className="h-full">
                <span className="text-sm font-semibold tracking-wider text-(--color-accent-400) tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="text-secondary mt-2 text-sm leading-relaxed">{step.description}</p>
              </GlassPanel>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
