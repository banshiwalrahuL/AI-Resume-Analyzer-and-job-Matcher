import { z } from 'zod'

const isoDate = z.string().refine((v) => v === '' || /^\d{4}-\d{2}-\d{2}$/.test(v), 'Enter a valid date')

export const applicationSchema = z.object({
  jobTitle: z.string().trim().min(1, 'Job title is required').max(120, 'Job title is too long'),
  company: z.string().trim().min(1, 'Company is required').max(120, 'Company name is too long'),
  status: z.enum(['saved', 'applied', 'shortlisted', 'interview', 'rejected', 'selected']),
  appliedAt: isoDate,
  interviewAt: isoDate,
  notes: z.string().max(2000, 'Notes can be up to 2000 characters'),
})

export type ApplicationFormValues = z.infer<typeof applicationSchema>
