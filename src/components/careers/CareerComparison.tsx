import { GlassPanel } from '@/components/glass'
import type { CareerPath } from '@/types'

const totalWeeks = (career: CareerPath) => career.roadmap.reduce((sum, step) => sum + (step.weeks ?? 0), 0)

/** Side-by-side comparison. A real table, so screen readers can navigate by row and column. */
export function CareerComparison({ careers }: { careers: CareerPath[] }) {
  const rows: { label: string; value: (c: CareerPath) => string }[] = [
    { label: 'Suitability', value: (c) => `${c.suitabilityPercent}%` },
    { label: 'Skills you have', value: (c) => String(c.requiredSkills.length - c.missingSkills.length) },
    { label: 'Skills to build', value: (c) => String(c.missingSkills.length) },
    { label: 'Estimated time to get ready', value: (c) => `~${totalWeeks(c)} weeks` },
    { label: 'Related jobs', value: (c) => String(c.relatedJobs.length) },
  ]

  return (
    <GlassPanel as="section" aria-labelledby="compare-title" variant="secondary" padding="lg">
      <h2 id="compare-title" className="mb-4 text-lg font-semibold tracking-tight">
        Compare paths
      </h2>
      {/* A horizontally scrollable region must be keyboard-focusable so keyboard users can scroll it (WCAG 2.1.1). */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className="overflow-x-auto" role="region" aria-label="Career comparison table" tabIndex={0}>
        <table className="w-full min-w-[32rem] text-left text-sm">
          <caption className="sr-only">Comparison of recommended career paths</caption>
          <thead>
            <tr className="border-b border-white/12">
              <td className="py-3 pr-4" />
              {careers.map((c) => (
                <th key={c.id} scope="col" className="px-3 py-3 font-semibold">
                  {c.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-white/8 last:border-0">
                <th scope="row" className="text-secondary py-3 pr-4 font-normal">
                  {row.label}
                </th>
                {careers.map((c) => (
                  <td key={c.id} className="px-3 py-3 tabular-nums">
                    {row.value(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted mt-4 text-xs">Time estimates add up the roadmap steps and are rough guides, not guarantees.</p>
    </GlassPanel>
  )
}
