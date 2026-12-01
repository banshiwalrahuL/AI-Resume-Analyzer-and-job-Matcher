import { zodResolver } from '@hookform/resolvers/zod'
import { Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router'
import { AuthCard } from '@/components/auth/AuthCard'
import { Divider } from '@/components/auth/Divider'
import { FormStatus } from '@/components/ui/FormStatus'
import { GoogleButton } from '@/components/auth/GoogleButton'
import { PasswordField } from '@/components/auth/PasswordField'
import { GlassButton, GlassInput } from '@/components/glass'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useLoginMutation } from '@/queries/auth'
import { paths } from '@/routes/paths'
import { loginSchema, type LoginFormValues } from '@/schemas/auth'
import { useAuthStore } from '@/store/auth.store'
import { applyServerFieldErrors, describeApiError } from '@/utils/errorMessage'

export default function LoginPage() {
  usePageTitle('Log in')
  const navigate = useNavigate()
  const location = useLocation()
  const setSession = useAuthStore((s) => s.setSession)
  const login = useLoginMutation()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema), mode: 'onTouched' })

  const onSubmit = handleSubmit((values) =>
    login.mutate(values, {
      onSuccess: (session) => {
        setSession(session)
        const from = (location.state as { from?: string } | null)?.from
        navigate(from ?? paths.dashboard, { replace: true })
      },
      onError: (error) => applyServerFieldErrors(error, setError, ['email', 'password']),
    }),
  )

  return (
    <AuthCard
      title="Welcome back"
      description="Log in to continue building your career."
      footer={
        <>
          New here?{' '}
          <Link to={paths.register} className="font-medium text-(--text-primary) underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {login.isError && <FormStatus tone="error">{describeApiError(login.error)}</FormStatus>}

        <GlassInput
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          leading={<Mail className="size-4" />}
          error={errors.email?.message}
          {...register('email')}
        />
        <div className="space-y-2">
          <PasswordField
            label="Password"
            autoComplete="current-password"
            placeholder="Your password"
            error={errors.password?.message}
            {...register('password')}
          />
          <div className="text-right">
            <Link to={paths.forgotPassword} className="text-secondary text-sm underline underline-offset-4 hover:text-(--text-primary)">
              Forgot password?
            </Link>
          </div>
        </div>

        <GlassButton type="submit" variant="primary" size="lg" className="w-full" loading={login.isPending}>
          {login.isPending ? 'Logging in' : 'Log in'}
        </GlassButton>

        <Divider>or</Divider>
        <GoogleButton label="Continue with Google" />
      </form>
    </AuthCard>
  )
}
