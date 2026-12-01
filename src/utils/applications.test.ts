import { createSampleApplications } from '@/mocks/applications'
import type { JobApplication } from '@/types'
import { computeTrackerStats, groupByStatus, weeklyApplicationCounts } from './applications'

const apps = createSampleApplications()

describe('application helpers', () => {
  it('groups applications by status, including empty columns', () => {
    const groups = groupByStatus(apps)
    expect(groups.saved).toHaveLength(2)
    expect(groups.applied).toHaveLength(2)
    expect(groups.selected).toHaveLength(1)
    expect(groupByStatus([]).interview).toEqual([])
  })

  it('computes response and interview rates from history', () => {
    const stats = computeTrackerStats(apps)
    expect(stats.total).toBe(8)
    expect(stats.applied).toBe(6)
    // replied: shortlisted, interview, rejected, selected = 4 of 6
    expect(stats.responseRate).toBe(67)
    // interviewed: interview + selected = 2 of 6
    expect(stats.interviewRate).toBe(33)
    expect(stats.offers).toBe(1)
  })

  it('returns null rates when nothing has been applied for', () => {
    const stats = computeTrackerStats([{ id: 'x', jobTitle: 'A', company: 'B', status: 'saved', history: [] }])
    expect(stats.responseRate).toBeNull()
    expect(stats.interviewRate).toBeNull()
  })

  it('buckets applications into weeks, oldest first', () => {
    const now = new Date('2025-06-11T12:00:00Z') // Wednesday
    const make = (appliedAt: string): JobApplication => ({ id: appliedAt, jobTitle: 'A', company: 'B', status: 'applied', appliedAt, history: [] })
    const counts = weeklyApplicationCounts([make('2025-06-09'), make('2025-06-10'), make('2025-06-02'), make('2024-01-01')], now, 4)
    expect(counts).toHaveLength(4)
    expect(counts.map((c) => c.value)).toEqual([0, 0, 1, 2])
    expect(counts[3]?.label).toBe('Jun 9')
  })
})
