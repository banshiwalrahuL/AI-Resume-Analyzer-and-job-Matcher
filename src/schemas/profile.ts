import { z } from 'zod'

const year = z.string().regex(/^\d{4}$/, 'Enter a 4-digit year')
const optionalYear = z.string().refine((v) => v === '' || /^\d{4}$/.test(v), 'Enter a 4-digit year')
const optionalMonth = z.string().refine((v) => v === '' || /^\d{4}-\d{2}$/.test(v), 'Enter a valid month')
const amount = z.string().refine((v) => v === '' || (/^\d+$/.test(v) && Number(v) > 0), 'Enter a whole number greater than 0')

const education = z
  .object({
    id: z.string(),
    institution: z.string().trim().min(1, 'Institution is required'),
    degree: z.string().trim().min(1, 'Degree is required'),
    field: z.string(),
    startYear: year,
    endYear: optionalYear,
  })
  .refine((e) => e.endYear === '' || Number(e.endYear) >= Number(e.startYear), { path: ['endYear'], message: 'End year cannot be before the start year' })

const experience = z
  .object({
    id: z.string(),
    company: z.string().trim().min(1, 'Company is required'),
    title: z.string().trim().min(1, 'Job title is required'),
    startDate: z.string().regex(/^\d{4}-\d{2}$/, 'Choose a start month'),
    endDate: optionalMonth,
    summary: z.string().max(1000, 'Keep the summary under 1000 characters'),
  })
  .refine((e) => e.endDate === '' || e.endDate >= e.startDate, { path: ['endDate'], message: 'End date cannot be before the start date' })

export const profileSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Enter your full name').max(80, 'Name is too long'),
    preferredLocation: z.string().max(120, 'Location is too long'),
    salaryMin: amount,
    salaryMax: amount,
    currency: z.enum(['INR', 'USD', 'EUR', 'GBP']),
    workPreferences: z.array(z.enum(['remote', 'hybrid', 'onsite'])),
    skills: z.array(z.string()),
    careerInterests: z.array(z.string()),
    education: z.array(education),
    experience: z.array(experience),
  })
  .refine((v) => (v.salaryMin === '') === (v.salaryMax === ''), { path: ['salaryMax'], message: 'Enter both a minimum and a maximum, or leave both empty' })
  .refine((v) => v.salaryMin === '' || v.salaryMax === '' || Number(v.salaryMax) >= Number(v.salaryMin), { path: ['salaryMax'], message: 'Maximum must be at least the minimum' })

export type ProfileFormValues = z.infer<typeof profileSchema>

export const MAX_AVATAR_BYTES = 2 * 1024 * 1024
const AVATAR_TYPES = ['image/png', 'image/jpeg', 'image/webp']

/** Client-side convenience check. The backend must validate the image again. */
export function validateAvatarFile(file: File): string | null {
  if (!AVATAR_TYPES.includes(file.type)) return 'Use a PNG, JPEG or WebP image.'
  if (file.size > MAX_AVATAR_BYTES) return 'Image is larger than 2 MB.'
  return null
}
