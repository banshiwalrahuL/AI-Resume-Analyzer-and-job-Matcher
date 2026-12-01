import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, User } from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { AuthCard } from '@/components/auth/AuthCard'
import { Divider } from '@/components/auth/Divider'
import { FormStatus } from '@/components/ui/FormStatus'
import { GoogleButton } from '@/components/auth/GoogleButton'
import { PasswordField } from '@/components/auth/PasswordField'
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter'
import { TurnstilePlaceholder } from '@/components/common/TurnstilePlaceholder'
import { GlassButton, GlassCheckbox, GlassInput } from '@/components/glass'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useRegisterMutation } from '@/queries/auth'
import { paths } from '@/routes/paths'
import { registerSchema, type RegisterFormValues } from '@/schemas/auth'
import { useAuthStore } from '@/store/auth.store'
import { applyServerFieldErrors, describeApiError } from '@/utils/errorMessage'

export default function RegisterPage() {
  usePageTitle('Create account')
  const navigate = useNavigate()
  const setSession = useAuthStore((s) => s.setSession)
  const registerUser = useRegisterMutation()

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: { acceptedTerms: false },
  })
  const password = useWatch({ control, name: 'password', defaultValue: '' })

  const onSubmit = handleSubmit(({ fullName, email, password, acceptedTerms }) =>
    registerUser.mutate(
      // The Turnstile token is added here once the real widget replaces the placeholder.
      { fullName, email, password, acceptedTerms },
      {
        onSuccess: (session) => {
          setSession(session)
          navigate(paths.dashboard, { replace: true })
        },
        onError: (error) => applyServerFieldErrors(error, setError, ['fullName', 'email', 'password']),
      },
    ),
  )

  return (
    <AuthCard
      title="Create your account"
      description="Analyze your resume and find roles that fit your skills."
      footer={
        <>
          Already have an account?{' '}
          <Link to={paths.login} className="font-medium text-(--text-primary) underline underline-offset-4">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {registerUser.isError && <FormStatus tone="error">{describeApiError(registerUser.error)}</FormStatus>}

        <GlassInput
          label="Full name"
          autoComplete="name"
          placeholder="Your full name"
          leading={<User className="size-4" />}
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <GlassInput
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          leading={<Mail className="size-4" />}
          error={errors.email?.message}
          {...register('email')}
        />
        <div className="space-y-3">
          <PasswordField
            label="Password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            error={errors.password?.message}
            {...register('password')}
          />
          <PasswordStrengthMeter password={password} />
        </div>
        <PasswordField
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Repeat your password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <GlassCheckbox error={errors.acceptedTerms?.message} {...register('acceptedTerms')}>
          I agree to the Terms of Service and Privacy Policy.
        </GlassCheckbox>

        <TurnstilePlaceholder />

        <GlassButton type="submit" variant="primary" size="lg" className="w-full" loading={registerUser.isPending}>
          {registerUser.isPending ? 'Creating account' : 'Create account'}
        </GlassButton>

        <Divider>or</Divider>
        <GoogleButton label="Sign up with Google" />
      </form>
    </AuthCard>
  )
}
