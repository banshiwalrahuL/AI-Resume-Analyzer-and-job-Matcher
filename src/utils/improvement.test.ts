import { createSampleResumeContent } from '@/mocks/improvement'
import { getSnippets, hasPlaceholders } from './improvement'

const content = createSampleResumeContent('r1')

describe('getSnippets', () => {
  it('only uses text that exists in the resume', () => {
    expect(getSnippets(content, 'summary')).toHaveLength(1)
    expect(getSnippets(content, 'experience-bullet').map((s) => s.id)).toEqual(['exp-1-b1', 'exp-1-b2'])
    expect(getSnippets(content, 'project')).toHaveLength(2)
  })

  it('combines every snippet for grammar checks', () => {
    expect(getSnippets(content, 'grammar')).toHaveLength(5)
  })

  it('offers the skills section for keywords and returns nothing without skills', () => {
    expect(getSnippets(content, 'keywords')[0]?.text).toBe('React, TypeScript, JavaScript, REST APIs, Git')
    expect(getSnippets({ ...content, skills: [] }, 'keywords')).toEqual([])
  })

  it('detects bracketed placeholders', () => {
    expect(hasPlaceholders('Did a thing [add the result]')).toBe(true)
    expect(hasPlaceholders('Did a thing')).toBe(false)
  })
})
