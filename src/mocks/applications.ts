import type { JobApplication } from '@/types'

const day = (daysAgo: number) => new Date(Date.now() - daysAgo * 86_400_000).toISOString().slice(0, 10)
const at = (daysAgo: number) => new Date(Date.now() - daysAgo * 86_400_000).toISOString()

/** SAMPLE DATA. Placeholder applications with fictional companies, for developing the tracker UI. */
export function createSampleApplications(): JobApplication[] {
  return [
    { id: 'app-1', jobId: 'sample-job-2', jobTitle: 'Full Stack Engineer', company: 'Sample Company B', status: 'saved', notes: 'Check the referral option before applying.', history: [{ status: 'saved', at: at(1) }] },
    { id: 'app-2', jobTitle: 'Backend Developer', company: 'Sample Company E', status: 'saved', history: [{ status: 'saved', at: at(2) }] },
    { id: 'app-3', jobId: 'sample-job-1', jobTitle: 'Frontend Developer', company: 'Sample Company A', status: 'applied', appliedAt: day(6), notes: 'Applied through the company site.', history: [{ status: 'saved', at: at(8) }, { status: 'applied', at: at(6) }] },
    { id: 'app-4', jobTitle: 'UI Engineer', company: 'Sample Company C', status: 'applied', appliedAt: day(13), history: [{ status: 'applied', at: at(13) }] },
    { id: 'app-5', jobTitle: 'Software Engineering Intern', company: 'Sample Company D', status: 'shortlisted', appliedAt: day(20), notes: 'Recruiter asked for a portfolio link.', history: [{ status: 'applied', at: at(20) }, { status: 'shortlisted', at: at(12) }] },
    { id: 'app-6', jobTitle: 'Product Engineer', company: 'Sample Company H', status: 'interview', appliedAt: day(25), interviewAt: day(-3), notes: 'Technical round. Revise React and system design basics.', history: [{ status: 'applied', at: at(25) }, { status: 'shortlisted', at: at(18) }, { status: 'interview', at: at(7) }] },
    { id: 'app-7', jobTitle: 'QA Automation Engineer', company: 'Sample Company G', status: 'rejected', appliedAt: day(32), history: [{ status: 'applied', at: at(32) }, { status: 'rejected', at: at(15) }] },
    { id: 'app-8', jobTitle: 'Data Analyst', company: 'Sample Company F', status: 'selected', appliedAt: day(45), notes: 'Offer received. Decision due next week.', history: [{ status: 'applied', at: at(45) }, { status: 'shortlisted', at: at(38) }, { status: 'interview', at: at(30) }, { status: 'selected', at: at(5) }] },
  ]
}
