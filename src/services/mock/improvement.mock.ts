import { createSampleResumeContent } from '@/mocks/improvement'
import type { ImprovementKind, ImprovementRequest, ImprovementService, ImprovementSuggestion } from '@/types'

/**
 * MOCK SERVICE. Same contract as `improvementApi`. This is NOT an AI model: it applies simple,
 * deterministic edits (casing, spacing, wording) and adds bracketed prompts asking the user to supply
 * real facts. It never invents achievements or experience. Development builds only.
 */
const delay = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))
let counter = 0

const tidy = (text: string) =>
  text
    .replace(/\s{2,}/g, ' ')
    .replace(/\bteh\b/gi, 'the')
    .replace(/\ba opportunity\b/gi, 'an opportunity')
    .trim()

const sentence = (text: string) => {
  const t = tidy(text)
  const capitalised = t.charAt(0).toUpperCase() + t.slice(1)
  return /[.!?]$/.test(capitalised) ? capitalised : `${capitalised}.`
}

const PLACEHOLDER = '[Add the measurable result if you have one, such as users, time saved or speed-up.]'

function build(kind: ImprovementKind, text: string, targetRole: string | undefined, variant: number): { suggestedText: string; rationale: string }[] {
  switch (kind) {
    case 'summary':
      return [
        {
          suggestedText: `${sentence(text).replace(/ I am looking for.*$/, '')} ${targetRole ? `Targeting ${targetRole} roles.` : '[Name the role you are targeting.]'} [Add one verifiable achievement.]`,
          rationale: 'Leads with what you do, names the target role, and prompts for a real achievement instead of inventing one.',
        },
      ]
    case 'experience-bullet':
    case 'project': {
      const base = sentence(text).replace(/^Worked on/, 'Contributed to').replace(/^Responsible for/i, 'Handled')
      const options = [
        { suggestedText: `${base} ${PLACEHOLDER}`, rationale: 'Starts with an action verb and asks for a measurable outcome. Only add numbers that are true.' },
        {
          suggestedText: `${base.replace(/\.$/, '')} using the technologies listed on your resume. ${PLACEHOLDER}`,
          rationale: 'Ties the work to your tools so keyword scanners can match it.',
        },
      ]
      return [options[variant % options.length]!]
    }
    case 'grammar':
      return [{ suggestedText: sentence(text), rationale: 'Fixes spacing, capitalisation, spelling and punctuation. The meaning is unchanged.' }]
    case 'keywords':
      return [
        {
          suggestedText: 'Testing, CI/CD, Accessibility',
          rationale: 'Frequently requested in roles you match but missing from your resume. Add a keyword only if it reflects your real experience.',
        },
      ]
    case 'role-specific':
      return [
        {
          suggestedText: targetRole
            ? `For ${targetRole} roles, move your strongest relevant project to the top and mirror the skill names used in job listings.`
            : 'Add a target role to get tailored advice.',
          rationale: 'Recruiters scan the top third of a resume first, so relevance there matters most.',
        },
      ]
  }
}

export const mockImprovementService: ImprovementService = {
  async getContent(resumeId) {
    await delay(300)
    return createSampleResumeContent(resumeId)
  },
  async suggest({ kind, originalText, targetRole }: ImprovementRequest): Promise<ImprovementSuggestion[]> {
    await delay(700)
    counter += 1
    return build(kind, originalText, targetRole, counter).map((s, i) => ({
      id: `mock-suggestion-${counter}-${i}`,
      kind,
      originalText,
      ...s,
    }))
  },
}
