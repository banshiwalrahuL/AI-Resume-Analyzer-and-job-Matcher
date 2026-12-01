import type { DashboardData } from '@/types'
import { createSampleJobs } from './jobs'

const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString()

/** SAMPLE DATA for developing the dashboard before the API exists. Not derived from any real user. */
export function createSampleDashboard(): DashboardData {
  const sampleJobs = createSampleJobs()
  const recommendedJobs = sampleJobs.slice(0, 3)
  const [best] = [...sampleJobs].sort((a, b) => b.matchPercent - a.matchPercent)

  return {
    isSample: true,
    resumeScore: {
      score: 82,
      analyzedAt: daysAgo(3),
      history: [
        { date: daysAgo(60), score: 61 },
        { date: daysAgo(40), score: 68 },
        { date: daysAgo(21), score: 74 },
        { date: daysAgo(3), score: 82 },
      ],
    },
    jobMatches: {
      total: sampleJobs.filter((job) => job.matchPercent >= 70).length,
      best: best ? { id: best.id, title: best.title, company: best.company, matchPercent: best.matchPercent } : null,
      recommended: recommendedJobs.map(({ id, title, company, matchPercent }) => ({ id, title, company, matchPercent })),
    },
    skills: {
      technical: [
        { name: 'React', level: 90 },
        { name: 'TypeScript', level: 78 },
        { name: 'REST APIs', level: 66 },
        { name: 'Testing', level: 42 },
      ],
      soft: [
        { name: 'Communication', level: 80 },
        { name: 'Teamwork', level: 74 },
        { name: 'Problem solving', level: 70 },
      ],
      distribution: [
        { category: 'Frontend', count: 8 },
        { category: 'Backend', count: 4 },
        { category: 'Tools', count: 5 },
        { category: 'Soft skills', count: 6 },
      ],
      toImprove: ['Testing', 'PostgreSQL', 'Accessibility'],
    },
    profile: {
      completionPercent: 63,
      missing: ['Career interests', 'Preferred location', 'Salary expectations'],
    },
    recentAnalyses: [
      { id: 'sample-resume-3', resumeName: 'Resume_v3.pdf', analyzedAt: daysAgo(3), score: 82 },
      { id: 'sample-resume-2', resumeName: 'Resume_v2.pdf', analyzedAt: daysAgo(21), score: 74 },
      { id: 'sample-resume-1', resumeName: 'Resume_v1.docx', analyzedAt: daysAgo(40), score: 68 },
    ],
    recommendedJobs,
    applicationActivity: { applied: 12, shortlisted: 5, interviews: 3, rejected: 4, selected: 1 },
    aiRecommendations: {
      improvements: [
        'Add measurable outcomes to your project bullets.',
        'Lead your summary with your strongest skill and target role.',
      ],
      missingSkills: ['Testing', 'PostgreSQL', 'Accessibility'],
      careers: ['Frontend Developer', 'Full Stack Engineer'],
      learning: ['Unit testing with Vitest', 'Relational database fundamentals'],
    },
  }
}
