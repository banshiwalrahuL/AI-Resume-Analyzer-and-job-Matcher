import { Clock, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import type { SkillGapItem, SkillPriority } from '@/types'
import { ProgressStepper } from './ProgressStepper'

const priorityTone: Record<SkillPriority, 'danger' | 'warm' | 'neutral'> = { high: 'danger', medium: 'warm', low: 'neutral' }
const priorityLabel: Record<SkillPriority, string> = { high: 'High priority', medium: 'Medium priority', low: 'Low priority' }

interface SkillGapRowProps {
  item: SkillGapItem
  onProgress: (skill: string, percent: number) => void
}

export function SkillGapRow({ item, onProgress }: SkillGapRowProps) {
  const learnable = item.status !== 'matching'
  const progress = item.progressPercent ?? 0

  return (
    <li className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-medium">{item.name}</h3>
        <Badge tone={priorityTone[item.priority]}>{priorityLabel[item.priority]}</Badge>
      </div>

      <div>
        <div className="text-muted mb-1 flex justify-between text-xs">
          <span>Importance for this role</span>
          <span className="tabular-nums">{item.importance}%</span>
        </div>
        <ProgressBar value={item.importance} label={`${item.name} importance`} className="h-1.5" tone="warm" />
      </div>

      {learnable && (
        <>
          {item.estimatedWeeks !== undefined && (
            <p className="text-secondary flex items-center gap-1.5 text-xs">
              <Clock className="size-3.5" aria-hidden="true" />
              About {item.estimatedWeeks} {item.estimatedWeeks === 1 ? 'week' : 'weeks'} to learn
            </p>
          )}
          {item.learningResources && item.learningResources.length > 0 && (
            <ul className="space-y-1 text-sm" aria-label={`Learning recommendations for ${item.name}`}>
              {item.learningResources.map((r) => (
                <li key={r.title}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded text-(--color-accent-400) underline underline-offset-4">
                    {r.title}
                    <ExternalLink className="size-3" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="space-y-2 border-t border-white/10 pt-3">
            <div className="text-muted flex justify-between text-xs">
              <span>Your progress</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
            <ProgressBar value={progress} label={`${item.name} learning progress`} className="h-1.5" />
            <ProgressStepper skill={item.name} value={progress} onChange={(p) => onProgress(item.name, p)} />
          </div>
        </>
      )}
    </li>
  )
}
