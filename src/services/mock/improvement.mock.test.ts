import { mockImprovementService } from './improvement.mock'

const digits = (text: string) => text.match(/\d+/g) ?? []

describe('mock improvement service (guard against invented facts)', () => {
  it('never introduces numbers that are not in the original text', async () => {
    for (const kind of ['summary', 'experience-bullet', 'project', 'grammar'] as const) {
      const [s] = await mockImprovementService.suggest({ resumeId: 'r', kind, originalText: 'Worked on the dashboard using React and TypeScript.', targetRole: 'Frontend Developer' })
      expect(digits(s!.suggestedText)).toEqual(digits('Worked on the dashboard using React and TypeScript.'))
    }
  })

  it('asks the user for measurable results instead of making them up', async () => {
    const [s] = await mockImprovementService.suggest({ resumeId: 'r', kind: 'experience-bullet', originalText: 'worked on login page', targetRole: undefined })
    expect(s!.suggestedText).toMatch(/\[[^\]]+\]/)
  })

  it('fixes grammar without changing meaning', async () => {
    const [s] = await mockImprovementService.suggest({ resumeId: 'r', kind: 'grammar', originalText: 'shows data from  teh api', targetRole: undefined })
    expect(s!.suggestedText).toBe('Shows data from the api.')
  })
})
