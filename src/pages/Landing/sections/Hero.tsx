import { ArrowRight, FileText } from 'lucide-react'
import { Link } from 'react-router'
import { Reveal } from '@/components/common/Reveal'
import { GlassPanel, glassButtonClass } from '@/components/glass'
import { paths } from '@/routes/paths'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="px-4 pt-10 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <GlassPanel variant="primary" padding="lg" className="max-w-3xl sm:!p-12">
            <p className="text-secondary inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium">
              <FileText className="size-3.5" aria-hidden="true" />
              PDF and DOCX resumes supported
            </p>
            <h1 id="hero-title" className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
              Your Career Deserves More Than Just a Resume.
            </h1>
            <p className="text-secondary mt-6 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
              Analyze your resume, discover opportunities, understand your skill gaps and build a smarter path toward your dream career.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to={paths.register} className={glassButtonClass({ variant: 'primary', size: 'lg' })}>
                Analyze My Resume
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link to={`${paths.landing}#features`} className={glassButtonClass({ variant: 'secondary', size: 'lg' })}>
                Explore Features
              </Link>
            </div>
          </GlassPanel>
        </Reveal>
      </div>
    </section>
  )
}
