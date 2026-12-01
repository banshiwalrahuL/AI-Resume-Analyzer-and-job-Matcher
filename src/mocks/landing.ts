/**
 * SAMPLE DATA for the landing page product preview only.
 * It illustrates the interface; none of it comes from a real analysis, user or job listing.
 */
export const previewSample = {
  resumeScore: 82,
  skills: [
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 78 },
    { name: 'REST APIs', level: 64 },
    { name: 'Testing', level: 42 },
  ],
  jobs: [
    { title: 'Frontend Developer', company: 'Sample Company A', match: 91 },
    { title: 'Full Stack Engineer', company: 'Sample Company B', match: 84 },
    { title: 'UI Engineer', company: 'Sample Company C', match: 78 },
  ],
  suggestion: 'Add measurable outcomes to your project bullets, for example the size of the user base or the speed-up you achieved.',
} as const
