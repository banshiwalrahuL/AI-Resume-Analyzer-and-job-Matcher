import type { SkillGapItem } from '@/types'

/** Share of target-role skills covered: matching counts fully, partial counts half. */
export function computeReadiness(items: SkillGapItem[]): number {
  if (items.length === 0) return 0
  const score = items.reduce((sum, i) => sum + (i.status === 'matching' ? 1 : i.status === 'partial' ? 0.5 : 0), 0)
  return Math.round((score / items.length) * 100)
}

const priorityRank = { high: 0, medium: 1, low: 2 } as const

/** Highest priority first, then most important. */
export function sortByPriority(items: SkillGapItem[]): SkillGapItem[] {
  return [...items].sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority] || b.importance - a.importance)
}

/** Average learning progress (0-100) across the named skills; skills without progress count as 0. */
export function averageProgress(skillNames: string[], items: SkillGapItem[]): number {
  const relevant = items.filter((i) => skillNames.includes(i.name))
  if (relevant.length === 0) return 0
  return Math.round(relevant.reduce((sum, i) => sum + (i.progressPercent ?? 0), 0) / relevant.length)
}
