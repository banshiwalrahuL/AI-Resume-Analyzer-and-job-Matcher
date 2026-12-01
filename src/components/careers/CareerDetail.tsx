import { ArrowRight, Lightbulb } from 'lucide-react'
import { Link } from 'react-router'
import { ScoreRing } from '@/components/charts/ScoreRing'
import { GlassPanel } from '@/components/glass'
import { Badge } from '@/components/ui/Badge'
import { paths } from '@/routes/paths'
import type { CareerPath } from '@/types'

export function CareerDetail({ career }: { career: CareerPath }) {
  return (
    <div className="space-y-5">
      <GlassPanel variant="primary" padding="lg" className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
        <ScoreRing value={career.suitabilityPercent} size={116} strokeWidth={9} caption="suitable" label={`Suitability for ${career.title}: ${career.suitabilityPercent} percent`} />
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{career.title}</h2>
          <p className="text-secondary mt-1.5 text-sm leading-relaxed">
            <span className="font-medium text-(--text-primary)">Why this fits: </span>
            {career.explanation}
          </p>
        </div>
      </GlassPanel>

      <div className="grid gap-5 md:grid-cols-2">
        <GlassPanel as="section" aria-label="Required skills" variant="secondary">
          <h3 className="mb-3 text-sm font-semibold tracking-tight">Required skills</h3>
          <ul className="flex flex-wrap gap-2">
            {career.requiredSkills.map((skill) => {
              const missing = career.missingSkills.includes(skill)
              return (
                <li key={skill}>
                  <Badge tone={missing ? 'warm' : 'accent'}>
                    {skill}
                    <span className="sr-only">{missing ? ' (missing)' : ' (you have this)'}</span>
                  </Badge>
                </li>
              )
            })}
          </ul>
          <p className="text-muted mt-3 text-xs">Highlighted in amber: skills missing from your resume.</p>
        </GlassPanel>

        <GlassPanel as="section" aria-label="Missing skills" variant="secondary">
          <h3 className="mb-3 text-sm font-semibold tracking-tight">Skills to build</h3>
          {career.missingSkills.length === 0 ? (
            <p className="text-secondary text-sm">You already have every required skill.</p>
          ) : (
            <>
              <ul className="flex flex-wrap gap-2">
                {career.missingSkills.map((skill) => (
                  <li key={skill}>
                    <Badge tone="warm">{skill}</Badge>
                  </li>
                ))}
              </ul>
              <Link to={paths.skillGap} className="mt-4 inline-flex items-center gap-1.5 rounded text-sm font-medium text-(--color-accent-400) underline underline-offset-4">
                Open skill gap analysis
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </>
          )}
        </GlassPanel>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <GlassPanel as="section" aria-label="Suggested projects" variant="secondary">
          <h3 className="mb-3 text-sm font-semibold tracking-tight">Suggested projects</h3>
          <ul className="space-y-3 text-sm">
            {career.suggestedProjects.map((project) => (
              <li key={project} className="flex gap-2.5">
                <Lightbulb className="mt-0.5 size-4 shrink-0 text-(--color-accent-400)" aria-hidden="true" />
                <span className="text-secondary leading-relaxed">{project}</span>
              </li>
            ))}
          </ul>
        </GlassPanel>

        <GlassPanel as="section" aria-label="Learning roadmap" variant="secondary">
          <h3 className="mb-3 text-sm font-semibold tracking-tight">Learning roadmap</h3>
          <ol className="space-y-3 text-sm">
            {career.roadmap.map((step, i) => (
              <li key={step.step} className="flex items-start gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-white/20 bg-white/6 text-xs font-semibold" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="text-secondary flex-1 leading-relaxed">{step.step}</span>
                {step.weeks !== undefined && <span className="text-muted shrink-0 text-xs">~{step.weeks} wks</span>}
              </li>
            ))}
          </ol>
        </GlassPanel>
      </div>

      <GlassPanel as="section" aria-label="Related jobs" variant="secondary">
        <h3 className="mb-3 text-sm font-semibold tracking-tight">Related jobs</h3>
        {career.relatedJobs.length === 0 ? (
          <p className="text-secondary text-sm">No related jobs found right now.</p>
        ) : (
          <ul className="divide-y divide-white/10">
            {career.relatedJobs.map((job) => (
              <li key={job.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <Link to={paths.jobDetails(job.id)} className="block truncate rounded text-sm font-medium hover:underline">
                    {job.title}
                  </Link>
                  <p className="text-muted truncate text-xs">{job.company}</p>
                </div>
                <Badge tone="accent" className="shrink-0 tabular-nums">{job.matchPercent}% match</Badge>
              </li>
            ))}
          </ul>
        )}
      </GlassPanel>
    </div>
  )
}
