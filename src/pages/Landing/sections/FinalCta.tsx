import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Reveal } from '@/components/common/Reveal'
import { GlassPanel, glassButtonClass } from '@/components/glass'
import { paths } from '@/routes/paths'

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="px-4 pt-8 pb-16 sm:px-8 sm:pb-24">
      <Reveal className="mx-auto max-w-4xl">
        <GlassPanel variant="floating" padding="lg" className="text-center sm:!p-14">
          <h2 id="cta-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Ready to see where your resume stands?
          </h2>
          <p className="text-secondary mx-auto mt-4 max-w-xl text-base sm:text-lg">
            Create an account and analyze your first resume in minutes.
          </p>
          <Link to={paths.register} className={glassButtonClass({ variant: 'primary', size: 'lg', className: 'mt-8' })}>
            Analyze My Resume
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </GlassPanel>
      </Reveal>
    </section>
  )
}
