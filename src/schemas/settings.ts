import { z } from 'zod'
import { newPassword } from './auth'

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Enter your current password'),
    newPassword,
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((v) => v.newPassword === v.confirmPassword, { path: ['confirmPassword'], message: 'Passwords do not match' })
  .refine((v) => v.newPassword !== v.currentPassword, { path: ['newPassword'], message: 'Choose a password different from your current one' })

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>

/** The word users must type to confirm account deletion. */
export const DELETE_CONFIRMATION_WORD = 'DELETE'
