import type { UserProfile } from '@/types'

/** SAMPLE DATA. A fictional profile for developing the profile page. */
export function createSampleProfile(): UserProfile {
  return {
    id: 'preview',
    fullName: 'Preview User',
    email: 'preview@example.com',
    education: [{ id: 'edu-1', institution: 'Sample University', degree: 'MCA', field: 'Computer Applications', startYear: 2024, endYear: 2026 }],
    experience: [{ id: 'exp-1', company: 'Sample Company A', title: 'Frontend Intern', startDate: '2025-01', endDate: '2025-06', summary: 'Built dashboard screens with React and TypeScript.' }],
    skills: ['React', 'TypeScript', 'JavaScript', 'REST APIs', 'Git'],
    careerInterests: [],
    preferredLocation: undefined,
    salaryExpectation: undefined,
    workPreferences: ['remote', 'hybrid'],
    completionPercent: 63,
  }
}
