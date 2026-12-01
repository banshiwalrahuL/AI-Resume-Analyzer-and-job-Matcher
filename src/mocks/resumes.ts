import type { Resume, ResumeAnalysis } from '@/types'

const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString()

/** SAMPLE DATA. Resumes shown before any real upload exists. IDs match the dashboard sample. */
export function createSampleResumes(): Resume[] {
  return [
    { id: 'sample-resume-3', name: 'Resume_v3.pdf', fileType: 'pdf', sizeBytes: 182_400, version: 3, uploadedAt: daysAgo(3), status: 'completed', overallScore: 82 },
    { id: 'sample-resume-2', name: 'Resume_v2.pdf', fileType: 'pdf', sizeBytes: 171_000, version: 2, uploadedAt: daysAgo(21), status: 'completed', overallScore: 74 },
    { id: 'sample-resume-1', name: 'Resume_v1.docx', fileType: 'docx', sizeBytes: 96_300, version: 1, uploadedAt: daysAgo(40), status: 'completed', overallScore: 68 },
  ]
}

/** SAMPLE DATA. Not derived from any real resume. */
export function createSampleAnalysis(resumeId: string): ResumeAnalysis {
  return {
    resumeId,
    analyzedAt: daysAgo(3),
    overallScore: 82,
    atsReadiness: 76,
    skills: [
      { name: 'React', category: 'technical' },
      { name: 'TypeScript', category: 'technical' },
      { name: 'JavaScript', category: 'technical' },
      { name: 'REST APIs', category: 'technical' },
      { name: 'Git', category: 'technical' },
      { name: 'Communication', category: 'soft' },
      { name: 'Teamwork', category: 'soft' },
    ],
    experience: {
      score: 78,
      summary: 'Roles and responsibilities are clear, but few bullets include measurable results.',
      findings: [
        { title: 'Clear role progression', detail: 'Job titles, companies and dates are easy to follow.' },
        { title: 'Limited quantified impact', detail: 'Only 2 of 9 bullets include numbers, such as users, speed or revenue.' },
      ],
    },
    education: {
      score: 88,
      summary: 'Education is complete and placed where recruiters expect it.',
      findings: [{ title: 'Complete entries', detail: 'Degree, institution and years are all present.' }],
    },
    projects: {
      score: 74,
      summary: 'Projects show relevant tools but do not explain your role or outcome.',
      findings: [
        { title: 'Relevant technologies', detail: 'Projects use React and TypeScript, matching common job requirements.' },
        { title: 'Outcome missing', detail: 'Describe what the project achieved and what you personally built.' },
      ],
    },
    keywords: {
      score: 70,
      summary: 'Core frontend keywords are present. Testing and tooling keywords are missing.',
      found: ['React', 'TypeScript', 'JavaScript', 'REST', 'Git'],
      missing: ['Testing', 'CI/CD', 'Accessibility'],
    },
    formatting: {
      score: 85,
      summary: 'Layout is clean and readable by automated parsers.',
      findings: [
        { title: 'Single-column layout', detail: 'Simple layouts are parsed more reliably than multi-column designs.' },
        { title: 'Inconsistent date format', detail: 'Use one date style throughout, such as "Mar 2024".' },
      ],
    },
    strengths: [
      { title: 'Relevant core skills', detail: 'React and TypeScript appear prominently and match many open roles.' },
      { title: 'Readable structure', detail: 'Sections are clearly labelled and in a conventional order.' },
    ],
    weaknesses: [
      { title: 'Few measurable results', detail: 'Most bullets describe tasks rather than outcomes.' },
      { title: 'No testing experience listed', detail: 'Testing is a common requirement for the roles you match.' },
    ],
    recommendations: [
      { title: 'Add numbers to your bullets', detail: 'For example: "Reduced page load time by 35% by lazy-loading routes".' },
      { title: 'Describe your role in each project', detail: 'State what you built and the result, using only facts that are true.' },
      { title: 'Add testing keywords if you have the experience', detail: 'If you have written tests, list the tools you used.' },
    ],
  }
}
