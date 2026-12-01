export type SkillCategory = 'technical' | 'soft'
export type SkillMatchStatus = 'matching' | 'partial' | 'missing'
export type SkillPriority = 'high' | 'medium' | 'low'

export interface Skill {
  name: string
  category: SkillCategory
}

export interface LearningResource {
  title: string
  url: string
}

export interface SkillGapItem extends Skill {
  status: SkillMatchStatus
  priority: SkillPriority
  /** 0-100: how important the skill is for the target role. */
  importance: number
  /** Estimated weeks to reach working proficiency, when the backend can estimate it. */
  estimatedWeeks?: number
  learningResources?: LearningResource[]
  /** 0-100: the user's own learning progress. */
  progressPercent?: number
}

export interface RoadmapStep {
  id: string
  title: string
  /** Names of skills covered by this step. */
  skills: string[]
  estimatedWeeks?: number
}

export interface SkillGapReport {
  targetRole: string
  availableRoles: string[]
  items: SkillGapItem[]
  roadmap: RoadmapStep[]
  generatedAt: string
}

/** Contract implemented by both the REST service and the labelled mock service. */
export interface SkillGapService {
  getReport: (targetRole?: string) => Promise<SkillGapReport>
  updateProgress: (targetRole: string, skill: string, progressPercent: number) => Promise<void>
}
