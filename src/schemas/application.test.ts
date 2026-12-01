import { applicationSchema } from './application'

const base = { jobTitle: 'Frontend Developer', company: 'Sample Co', status: 'saved' as const, appliedAt: '', interviewAt: '', notes: '' }

describe('applicationSchema', () => {
  it('accepts minimal and full data', () => {
    expect(applicationSchema.safeParse(base).success).toBe(true)
    expect(applicationSchema.safeParse({ ...base, appliedAt: '2025-06-01', notes: 'hi' }).success).toBe(true)
  })

  it('requires a title and company and a valid date', () => {
    expect(applicationSchema.safeParse({ ...base, jobTitle: ' ' }).success).toBe(false)
    expect(applicationSchema.safeParse({ ...base, company: '' }).success).toBe(false)
    expect(applicationSchema.safeParse({ ...base, appliedAt: '06/01/2025' }).success).toBe(false)
  })
})
