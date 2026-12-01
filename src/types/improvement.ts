export type ImprovementKind = 'summary' | 'experience-bullet' | 'project' | 'grammar' | 'keywords' | 'role-specific'

export interface ImprovementRequest {
  resumeId: string
  kind: ImprovementKind
  /** Original text taken from the user's resume. Suggestions must not invent new facts. */
  originalText: string
  targetRole?: string
}

export interface ImprovementSuggestion {
  id: string
  kind: ImprovementKind
  originalText: string
  suggestedText: string
  rationale: string
}

export interface ResumeContent {
  resumeId: string
  summary: string
  experience: { id: string; role: string; company: string; bullets: { id: string; text: string }[] }[]
  projects: { id: string; name: string; description: string }[]
  skills: string[]
}

/** Contract implemented by both the REST service and the labelled mock service. */
export interface ImprovementService {
  getContent: (resumeId: string) => Promise<ResumeContent>
  suggest: (request: ImprovementRequest) => Promise<ImprovementSuggestion[]>
}
