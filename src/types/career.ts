export interface CareerPath {
  id: string
  title: string
  /** 0-100 */
  suitabilityPercent: number
  explanation: string
  requiredSkills: string[]
  missingSkills: string[]
  suggestedProjects: string[]
  roadmap: { step: string; weeks?: number }[]
  relatedJobs: { id: string; title: string; company: string; matchPercent: number }[]
}

/** Contract implemented by both the REST service and the labelled mock service. */
export interface CareersService {
  recommendations: () => Promise<CareerPath[]>
}
