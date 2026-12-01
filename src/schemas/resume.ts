import { z } from 'zod'

export const MAX_RESUME_BYTES = 5 * 1024 * 1024

const ACCEPTED_EXTENSIONS = ['.pdf', '.docx']
const ACCEPTED_MIME_TYPES = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']

/** Client-side check for convenience. The backend must validate type, size and content again. */
export const resumeFileSchema = z
  .instanceof(File)
  .refine((f) => f.size > 0, 'This file is empty.')
  .refine((f) => f.size <= MAX_RESUME_BYTES, 'File is larger than 5 MB.')
  .refine(
    (f) => ACCEPTED_EXTENSIONS.some((ext) => f.name.toLowerCase().endsWith(ext)) && (!f.type || ACCEPTED_MIME_TYPES.includes(f.type)),
    'Only PDF and DOCX files are supported.',
  )

/** Returns an error message, or null when the file is acceptable. */
export function validateResumeFile(file: File): string | null {
  const result = resumeFileSchema.safeParse(file)
  return result.success ? null : (result.error.issues[0]?.message ?? 'Invalid file.')
}
