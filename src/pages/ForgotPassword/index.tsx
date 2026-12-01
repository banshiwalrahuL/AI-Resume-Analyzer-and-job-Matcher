import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { AuthCard } from '@/components/auth/AuthCard'
import { FormStatus } from '@/components/ui/FormStatus'
import { GlassButton, GlassInput, glassButtonClass } from '@/components/glass'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useForgotPasswordMutation } from '@/queries/auth'
import { paths } from '@/routes/paths'
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '@/schemas/auth'
import { describeApiError } from '@/utils/errorMessage'

export default function ForgotPasswordPage() {
  usePageTitle('Forgot password')
  const forgot = useForgotPasswordMutation()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({ resolver: zodResolver(forgotPasswordSchema), mode: 'onTouched' })

  const onSubmit = handleSubmit((values) => forgot.mutate(values))

  return (
    <AuthCard
      title="Forgot your password?"
      description="Enter the email you registered with and we will send you a reset link."
      footer={
        <Link to={paths.login} className="inline-flex items-center gap-1.5 font-medium text-(--text-primary) underline underline-offset-4">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to log in
        </Link>
      }
    >
      {forgot.isSuccess ? (
        <div className="space-y-5">
          <FormStatus tone="success">
            If an account exists for that email, a reset link is on its way. Check your inbox and spam folder.
          </FormStatus>
          <Link to={paths.login} className={glassButtonClass({ variant: 'secondary', className: 'w-full' })}>
            Return to log in
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {forgot.isError && <FormStatus tone="error">{describeApiError(forgot.error)}</FormStatus>}
          <GlassInput
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            leading={<Mail className="size-4" />}
            error={errors.email?.message}
            {...register('email')}
          />
          <GlassButton type="submit" variant="primary" size="lg" className="w-full" loading={forgot.isPending}>
            {forgot.isPending ? 'Sending link' : 'Send reset link'}
          </GlassButton>
        </form>
      )}
    </AuthCard>
  )
}
