import type { JobMatch } from './job'

export interface ScorePoint {
  date: string
  score: number
}

export interface SkillLevel {
  name: string
  /** 0-100 */
  level: number
}

export interface SkillDistributionSlice {
  category: string
  count: number
}

export interface RecentAnalysis {
  id: string
  resumeName: string
  analyzedAt: string
  score: number
}

export interface ApplicationActivity {
  applied: number
  shortlisted: number
  interviews: number
  rejected: number
  selected: number
}

export interface DashboardData {
  /** True when this payload comes from the labelled mock service rather than the API. */
  isSample: boolean
  resumeScore: {
    score: number
    analyzedAt: string
    /** Oldest first. Trend is only shown when at least two points exist. */
    history: ScorePoint[]
  } | null
  jobMatches: {
    total: number
    best: Pick<JobMatch, 'id' | 'title' | 'company' | 'matchPercent'> | null
    recommended: Pick<JobMatch, 'id' | 'title' | 'company' | 'matchPercent'>[]
  }
  skills: {
    technical: SkillLevel[]
    soft: SkillLevel[]
    distribution: SkillDistributionSlice[]
    toImprove: string[]
  }
  profile: {
    completionPercent: number
    missing: string[]
  }
  recentAnalyses: RecentAnalysis[]
  recommendedJobs: JobMatch[]
  applicationActivity: ApplicationActivity
  aiRecommendations: {
    improvements: string[]
    missingSkills: string[]
    careers: string[]
    learning: string[]
  }
}

/** Contract implemented by both the REST service and the labelled mock service. */
export interface DashboardService {
  getOverview: () => Promise<DashboardData>
}
