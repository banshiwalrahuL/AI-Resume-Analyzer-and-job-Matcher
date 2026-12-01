import { createSampleSkillGapItems, sampleRoles } from '@/mocks/skillGap'
import type { SkillGapItem, SkillGapService } from '@/types'

/**
 * MOCK SERVICE. Same contract as `skillGapApi`. Progress changes live in memory until reload.
 * Development builds only (see skillGap.service.ts).
 */
const delay = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))
let progress: Map<string, number> | undefined
const getProgress = () => (progress ??= new Map())
const priorityRank = { high: 0, medium: 1, low: 2 } as const

export const mockSkillGapService: SkillGapService = {
  async getReport(targetRole = sampleRoles[0]!) {
    await delay(350)
    const items: SkillGapItem[] = createSampleSkillGapItems(targetRole).map((item) => {
      const saved = getProgress().get(`${targetRole}:${item.name}`)
      return saved === undefined ? item : { ...item, progressPercent: saved }
    })
    const roadmap = items
      .filter((i) => i.status !== 'matching')
      .sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority] || b.importance - a.importance)
      .map((i) => ({ id: i.name, title: `Learn ${i.name}`, skills: [i.name], estimatedWeeks: i.estimatedWeeks }))
    return { targetRole, availableRoles: sampleRoles, items, roadmap, generatedAt: new Date().toISOString() }
  },
  async updateProgress(targetRole, skill, progressPercent) {
    await delay(150)
    getProgress().set(`${targetRole}:${skill}`, progressPercent)
  },
}
