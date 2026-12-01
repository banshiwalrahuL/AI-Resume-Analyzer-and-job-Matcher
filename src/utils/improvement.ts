import type { ImprovementKind, ResumeContent } from '@/types'

export interface Snippet {
  id: string
  label: string
  text: string
}

export const improvementTabs: { id: ImprovementKind; label: string; description: string }[] = [
  { id: 'summary', label: 'Summary', description: 'Rewrite your professional summary.' },
  { id: 'experience-bullet', label: 'Experience', description: 'Strengthen the bullet points under your roles.' },
  { id: 'project', label: 'Projects', description: 'Make project descriptions clearer.' },
  { id: 'grammar', label: 'Grammar', description: 'Fix spelling, spacing and punctuation anywhere in your resume.' },
  { id: 'keywords', label: 'Keywords', description: 'See keywords that roles you match ask for.' },
  { id: 'role-specific', label: 'Role fit', description: 'Get advice tailored to a target role. Enter the role above.' },
]

/** The pieces of resume text that can be improved on a given tab. Taken only from the user's resume. */
export function getSnippets(content: ResumeContent, kind: ImprovementKind): Snippet[] {
  const summary: Snippet[] = content.summary ? [{ id: 'summary', label: 'Professional summary', text: content.summary }] : []
  const bullets: Snippet[] = content.experience.flatMap((job) =>
    job.bullets.map((b) => ({ id: b.id, label: `${job.role} at ${job.company}`, text: b.text })),
  )
  const projects: Snippet[] = content.projects.map((p) => ({ id: p.id, label: p.name, text: p.description }))

  switch (kind) {
    case 'summary':
      return summary
    case 'experience-bullet':
      return bullets
    case 'project':
      return projects
    case 'grammar':
      return [...summary, ...bullets, ...projects]
    case 'keywords':
      return content.skills.length ? [{ id: 'skills', label: 'Skills section', text: content.skills.join(', ') }] : []
    case 'role-specific':
      return [{ id: 'role-context', label: 'Summary and skills', text: [content.summary, content.skills.length ? `Skills: ${content.skills.join(', ')}` : ''].filter(Boolean).join(' ') }]
  }
}

/** Bracketed parts that the user must replace with real details. */
export const PLACEHOLDER_PATTERN = /(\[[^\]]+\])/g
export const hasPlaceholders = (text: string) => /\[[^\]]+\]/.test(text)
