import type { ResumeContent } from '@/types'

/** SAMPLE DATA. Placeholder resume text used to design the improvement workspace. */
export function createSampleResumeContent(resumeId: string): ResumeContent {
  return {
    resumeId,
    summary: 'Developer with experience building web apps. I am looking for a opportunity to grow my skills and work in a team.',
    experience: [
      {
        id: 'exp-1',
        role: 'Frontend Intern',
        company: 'Sample Company A',
        bullets: [
          { id: 'exp-1-b1', text: 'Worked on the dashboard using React and TypeScript.' },
          { id: 'exp-1-b2', text: 'responsible for fixing bugs reported by the QA team.' },
        ],
      },
    ],
    projects: [
      { id: 'proj-1', name: 'Task Manager App', description: 'A web app to manage daily tasks  built with React.  Users can add and complete tasks.' },
      { id: 'proj-2', name: 'Weather Dashboard', description: 'Shows weather data from a public API teh user can search by city' },
    ],
    skills: ['React', 'TypeScript', 'JavaScript', 'REST APIs', 'Git'],
  }
}
