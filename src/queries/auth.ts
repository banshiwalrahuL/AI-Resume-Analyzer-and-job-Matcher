import { useMutation } from '@tanstack/react-query'
import { authApi } from '@/services/api/auth.api'

export const useLoginMutation = () => useMutation({ mutationFn: authApi.login })
export const useRegisterMutation = () => useMutation({ mutationFn: authApi.register })
export const useForgotPasswordMutation = () => useMutation({ mutationFn: authApi.forgotPassword })
export const useResetPasswordMutation = () => useMutation({ mutationFn: authApi.resetPassword })
