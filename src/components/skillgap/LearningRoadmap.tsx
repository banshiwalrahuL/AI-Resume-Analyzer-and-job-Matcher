import { Check } from 'lucide-react'
import { GlassPanel } from '@/components/glass'
import { ProgressBar } from '@/components/ui/ProgressBar'
import type { RoadmapStep, SkillGapItem } from '@/types'
import { cn } from '@/utils/cn'
import { averageProgress } from '@/utils/skillGap'

/** Ordered learning plan. Each step's progress follows the progress set on its skills. */
export function LearningRoadmap({ steps, items }: { steps: RoadmapStep[]; items: SkillGapItem[] }) {
  return (
    <GlassPanel as="section" aria-labelledby="roadmap-title" variant="primary" padding="lg">
      <h2 id="roadmap-title" className="mb-1 text-lg font-semibold tracking-tight">
        Learning roadmap
      </h2>
      <p className="text-secondary mb-6 text-sm">Work through these in order. Progress updates as you track each skill.</p>
      {steps.length === 0 ? (
        <p className="text-secondary text-sm">Nothing to learn for this role. You already cover its skills.</p>
      ) : (
        <ol className="space-y-4">
          {steps.map((step, i) => {
            const progress = averageProgress(step.skills, items)
            const done = progress >= 100
            return (
              <li key={step.id} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border text-xs font-semibold',
                    done ? 'border-transparent bg-gradient-to-b from-[#86eaee] to-[#22b6c5] text-(--color-ink-950)' : 'border-white/20 bg-white/6',
                  )}
                >
                  {done ? <Check className="size-4" /> : i + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-medium">
                      {step.title}
                      {done && <span className="sr-only"> (completed)</span>}
                    </h3>
                    {step.estimatedWeeks !== undefined && <span className="text-muted text-xs">~{step.estimatedWeeks} weeks</span>}
                  </div>
                  <ProgressBar value={progress} label={`${step.title} progress`} className="h-1.5" />
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </GlassPanel>
  )
}
