import type { CareerPath } from '@/types'

/** SAMPLE DATA. Illustrative recommendations; related jobs reference the sample listings. */
export function createSampleCareers(): CareerPath[] {
  return [
    {
      id: 'career-frontend',
      title: 'Frontend Developer',
      suitabilityPercent: 88,
      explanation: 'React and TypeScript are the core of your resume and match most frontend roles. Testing is the main gap.',
      requiredSkills: ['React', 'TypeScript', 'CSS', 'Testing', 'Accessibility'],
      missingSkills: ['Testing', 'Accessibility'],
      suggestedProjects: ['Add unit and component tests to an existing project', 'Build an accessible component library with keyboard support'],
      roadmap: [
        { step: 'Learn component and unit testing', weeks: 6 },
        { step: 'Audit one project for accessibility', weeks: 3 },
        { step: 'Publish a small portfolio piece', weeks: 2 },
      ],
      relatedJobs: [
        { id: 'sample-job-1', title: 'Frontend Developer', company: 'Sample Company A', matchPercent: 91 },
        { id: 'sample-job-3', title: 'UI Engineer', company: 'Sample Company C', matchPercent: 78 },
      ],
    },
    {
      id: 'career-fullstack',
      title: 'Full Stack Engineer',
      suitabilityPercent: 79,
      explanation: 'Your frontend and API experience transfers well. A database and deployment skills would complete the profile.',
      requiredSkills: ['React', 'Node.js', 'REST APIs', 'PostgreSQL', 'Docker'],
      missingSkills: ['PostgreSQL', 'Docker'],
      suggestedProjects: ['Build a CRUD app with a relational database', 'Containerize an existing project'],
      roadmap: [
        { step: 'Learn relational database fundamentals', weeks: 6 },
        { step: 'Containerize a project with Docker', weeks: 3 },
        { step: 'Deploy a full stack app', weeks: 3 },
      ],
      relatedJobs: [{ id: 'sample-job-2', title: 'Full Stack Engineer', company: 'Sample Company B', matchPercent: 84 }],
    },
    {
      id: 'career-qa',
      title: 'QA Automation Engineer',
      suitabilityPercent: 62,
      explanation: 'JavaScript is a solid base, but testing and pipeline experience are central to this path and not on your resume yet.',
      requiredSkills: ['JavaScript', 'Testing', 'CI/CD', 'API Testing'],
      missingSkills: ['Testing', 'CI/CD', 'API Testing'],
      suggestedProjects: ['Write an end-to-end test suite for a public demo app', 'Set up a CI pipeline that runs tests on every commit'],
      roadmap: [
        { step: 'Learn test automation fundamentals', weeks: 6 },
        { step: 'Learn continuous integration', weeks: 4 },
        { step: 'Practice API testing', weeks: 3 },
      ],
      relatedJobs: [{ id: 'sample-job-7', title: 'QA Automation Engineer', company: 'Sample Company G', matchPercent: 70 }],
    },
  ]
}
