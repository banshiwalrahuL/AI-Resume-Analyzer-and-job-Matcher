import type { SkillGapItem } from '@/types'

/** SAMPLE DATA. Illustrative skill comparisons; learning-resource links are placeholders. */
export const sampleRoles = ['Frontend Developer', 'Full Stack Engineer', 'QA Automation Engineer']

const res = (title: string) => [{ title: `Sample course: ${title}`, url: 'https://example.com/learning' }]

const item = (
  name: string,
  status: SkillGapItem['status'],
  priority: SkillGapItem['priority'],
  importance: number,
  extra: Partial<SkillGapItem> = {},
): SkillGapItem => ({ name, category: 'technical', status, priority, importance, ...extra })

export function createSampleSkillGapItems(role: string): SkillGapItem[] {
  const common: SkillGapItem[] = [
    { name: 'Communication', category: 'soft', status: 'matching', priority: 'medium', importance: 70 },
    { name: 'Teamwork', category: 'soft', status: 'matching', priority: 'low', importance: 55 },
  ]
  switch (role) {
    case 'Full Stack Engineer':
      return [
        item('React', 'matching', 'high', 90),
        item('Node.js', 'matching', 'high', 88),
        item('REST APIs', 'matching', 'high', 82),
        item('TypeScript', 'partial', 'medium', 75, { estimatedWeeks: 3, progressPercent: 50, learningResources: res('Advanced TypeScript') }),
        item('PostgreSQL', 'missing', 'high', 85, { estimatedWeeks: 6, progressPercent: 0, learningResources: res('Relational databases') }),
        item('Docker', 'missing', 'medium', 65, { estimatedWeeks: 3, progressPercent: 0, learningResources: res('Containers basics') }),
        item('System Design', 'missing', 'low', 50, { estimatedWeeks: 8, progressPercent: 0, learningResources: res('System design primer') }),
        ...common,
      ]
    case 'QA Automation Engineer':
      return [
        item('JavaScript', 'matching', 'high', 85),
        item('Git', 'matching', 'medium', 60),
        item('Testing', 'partial', 'high', 95, { estimatedWeeks: 6, progressPercent: 25, learningResources: res('Test automation') }),
        item('CI/CD', 'missing', 'high', 80, { estimatedWeeks: 4, progressPercent: 0, learningResources: res('Continuous integration') }),
        item('API Testing', 'missing', 'medium', 70, { estimatedWeeks: 3, progressPercent: 0, learningResources: res('Testing REST APIs') }),
        ...common,
      ]
    default:
      return [
        item('React', 'matching', 'high', 95),
        item('TypeScript', 'matching', 'high', 90),
        item('JavaScript', 'matching', 'high', 88),
        item('CSS', 'matching', 'medium', 80),
        item('Testing', 'partial', 'high', 85, { estimatedWeeks: 6, progressPercent: 25, learningResources: res('Frontend testing') }),
        item('Accessibility', 'partial', 'medium', 70, { estimatedWeeks: 4, progressPercent: 50, learningResources: res('Web accessibility') }),
        item('Design Systems', 'missing', 'medium', 60, { estimatedWeeks: 5, progressPercent: 0, learningResources: res('Design systems') }),
        item('Performance Optimization', 'missing', 'medium', 65, { estimatedWeeks: 4, progressPercent: 0, learningResources: res('Web performance') }),
        item('CI/CD', 'missing', 'low', 45, { estimatedWeeks: 3, progressPercent: 0, learningResources: res('Continuous delivery') }),
        ...common,
      ]
  }
}
