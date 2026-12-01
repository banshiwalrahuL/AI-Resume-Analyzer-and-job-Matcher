import type { SkillGapItem } from '@/types'
import { averageProgress, computeReadiness, sortByPriority } from './skillGap'

const item = (name: string, status: SkillGapItem['status'], priority: SkillGapItem['priority'], importance: number, progressPercent?: number): SkillGapItem => ({
  name,
  category: 'technical',
  status,
  priority,
  importance,
  progressPercent,
})

describe('skill gap helpers', () => {
  it('computes readiness with partial skills counting half', () => {
    expect(computeReadiness([item('a', 'matching', 'high', 1), item('b', 'partial', 'high', 1), item('c', 'missing', 'high', 1), item('d', 'missing', 'low', 1)])).toBe(38)
    expect(computeReadiness([])).toBe(0)
  })

  it('sorts by priority then importance', () => {
    const sorted = sortByPriority([item('low', 'missing', 'low', 99), item('high-lo', 'missing', 'high', 10), item('high-hi', 'missing', 'high', 90)])
    expect(sorted.map((i) => i.name)).toEqual(['high-hi', 'high-lo', 'low'])
  })

  it('averages progress, treating unset progress as zero', () => {
    const items = [item('a', 'missing', 'high', 1, 50), item('b', 'missing', 'high', 1)]
    expect(averageProgress(['a', 'b'], items)).toBe(25)
    expect(averageProgress(['zzz'], items)).toBe(0)
  })
})
