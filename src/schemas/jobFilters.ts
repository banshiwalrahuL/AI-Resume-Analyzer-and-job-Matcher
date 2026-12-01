import { z } from 'zod'

/** Parsed from URL search params so filtered views can be shared and restored. */
export const jobFiltersSchema = z.object({
  q: z.string().trim().optional(),
  title: z.string().trim().optional(),
  location: z.string().trim().optional(),
  experience: z.string().optional(),
  minSalary: z.coerce.number().int().positive().optional().catch(undefined),
  locationMode: z.enum(['remote', 'hybrid', 'onsite']).optional().catch(undefined),
  internship: z.enum(['true']).optional().catch(undefined),
  skills: z
    .string()
    .optional()
    .transform((v) => (v ? v.split(',').map((s) => s.trim()).filter(Boolean) : [])),
  page: z.coerce.number().int().min(1).optional().catch(undefined),
})

export type JobFilters = z.infer<typeof jobFiltersSchema>
