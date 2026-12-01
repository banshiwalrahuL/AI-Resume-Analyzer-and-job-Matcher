import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router'
import { AuthCard } from '@/components/auth/AuthCard'
import { FormStatus } from '@/components/ui/FormStatus'
import { PasswordField } from '@/components/auth/PasswordField'
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter'
import { GlassButton, glassButtonClass } from '@/components/glass'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useResetPasswordMutation } from '@/queries/auth'
import { paths } from '@/routes/paths'
import { resetPasswordSchema, type ResetPasswordFormValues } from '@/schemas/auth'
import { describeApiError } from '@/utils/errorMessage'

export default function ResetPasswordPage() {
  usePageTitle('Reset password')
  const [params] = useSearchParams()
  const token = params.get('token')
  const reset = useResetPasswordMutation()

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({ resolver: zodResolver(resetPasswordSchema), mode: 'onTouched' })
  const password = useWatch({ control, name: 'password', defaultValue: '' })

  if (!token) {
    return (
      <AuthCard title="Reset link not valid" description="This password reset link is missing or incomplete.">
        <div className="space-y-5">
          <FormStatus tone="error">Request a new reset link to continue.</FormStatus>
          <Link to={paths.forgotPassword} className={glassButtonClass({ variant: 'primary', className: 'w-full' })}>
            Request a new link
          </Link>
        </div>
      </AuthCard>
    )
  }

  const onSubmit = handleSubmit(({ password }) => reset.mutate({ token, password }))

  return (
    <AuthCard title="Choose a new password" description="Use a strong password you do not use anywhere else.">
      {reset.isSuccess ? (
        <div className="space-y-5">
          <FormStatus tone="success">Your password has been updated. You can now log in.</FormStatus>
          <Link to={paths.login} className={glassButtonClass({ variant: 'primary', className: 'w-full' })}>
            Go to log in
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {reset.isError && <FormStatus tone="error">{describeApiError(reset.error)}</FormStatus>}
          <div className="space-y-3">
            <PasswordField
              label="New password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              error={errors.password?.message}
              {...register('password')}
            />
            <PasswordStrengthMeter password={password} />
          </div>
          <PasswordField
            label="Confirm new password"
            autoComplete="new-password"
            placeholder="Repeat your new password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
          <GlassButton type="submit" variant="primary" size="lg" className="w-full" loading={reset.isPending}>
            {reset.isPending ? 'Updating password' : 'Update password'}
          </GlassButton>
        </form>
      )}
    </AuthCard>
  )
}
