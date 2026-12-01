import { CircleCheck, CircleDashed, CircleDot, type LucideIcon } from 'lucide-react'
import { useId } from 'react'
import { GlassPanel } from '@/components/glass'
import type { SkillGapItem, SkillMatchStatus } from '@/types'
import { sortByPriority } from '@/utils/skillGap'
import { SkillGapRow } from './SkillGapRow'

const meta: Record<SkillMatchStatus, { title: string; icon: LucideIcon; color: string; empty: string }> = {
  matching: { title: 'Matching skills', icon: CircleCheck, color: 'text-(--status-success)', empty: 'None of the required skills match yet.' },
  partial: { title: 'Partially matching', icon: CircleDot, color: 'text-[#ffc46b]', empty: 'No skills are partially covered.' },
  missing: { title: 'Missing skills', icon: CircleDashed, color: 'text-(--status-danger)', empty: 'No missing skills. You cover everything this role asks for.' },
}

interface SkillCategoryPanelProps {
  status: SkillMatchStatus
  items: SkillGapItem[]
  onProgress: (skill: string, percent: number) => void
}

export function SkillCategoryPanel({ status, items, onProgress }: SkillCategoryPanelProps) {
  const id = useId()
  const { title, icon: Icon, color, empty } = meta[status]
  const list = sortByPriority(items.filter((i) => i.status === status))

  return (
    <GlassPanel as="section" aria-labelledby={id} variant="secondary" className="flex h-full flex-col">
      <h2 id={id} className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-tight">
        <Icon className={`size-4 ${color}`} aria-hidden="true" />
        {title}
        <span className="text-muted font-normal tabular-nums">({list.length})</span>
      </h2>
      {list.length === 0 ? (
        <p className="text-secondary text-sm">{empty}</p>
      ) : (
        <ul className="space-y-3">
          {list.map((item) => (
            <SkillGapRow key={item.name} item={item} onProgress={onProgress} />
          ))}
        </ul>
      )}
    </GlassPanel>
  )
}
