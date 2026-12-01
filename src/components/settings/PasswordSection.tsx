import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { PasswordField } from '@/components/auth/PasswordField'
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter'
import { GlassButton } from '@/components/glass'
import { FormStatus } from '@/components/ui/FormStatus'
import { useChangePasswordMutation } from '@/queries/settings'
import { changePasswordSchema, type ChangePasswordFormValues } from '@/schemas/settings'
import { describeApiError } from '@/utils/errorMessage'
import { SettingsSection } from './SettingsSection'

export function PasswordSection() {
  const change = useChangePasswordMutation()
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({ resolver: zodResolver(changePasswordSchema), mode: 'onTouched' })
  const newPassword = useWatch({ control, name: 'newPassword', defaultValue: '' })

  const onSubmit = handleSubmit(({ currentPassword, newPassword }) => change.mutate({ currentPassword, newPassword }, { onSuccess: () => reset() }))

  return (
    <SettingsSection title="Password" description="Choose a strong password you do not use anywhere else.">
      <form onSubmit={onSubmit} noValidate className="max-w-md space-y-4">
        {change.isError && <FormStatus tone="error">{describeApiError(change.error)}</FormStatus>}
        {change.isSuccess && <FormStatus tone="success">Your password has been updated.</FormStatus>}
        <PasswordField label="Current password" autoComplete="current-password" error={errors.currentPassword?.message} {...register('currentPassword')} />
        <div className="space-y-3">
          <PasswordField label="New password" autoComplete="new-password" error={errors.newPassword?.message} {...register('newPassword')} />
          <PasswordStrengthMeter password={newPassword} />
        </div>
        <PasswordField label="Confirm new password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
        <GlassButton type="submit" variant="primary" loading={change.isPending}>
          Update password
        </GlassButton>
      </form>
    </SettingsSection>
  )
}
