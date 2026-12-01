import type { AuthSession, ForgotPasswordRequest, LoginRequest, RegisterRequest, ResetPasswordRequest } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

export const authApi = {
  login: (body: LoginRequest) => apiClient.post<AuthSession>(endpoints.auth.login, body).then((r) => r.data),
  register: (body: RegisterRequest) => apiClient.post<AuthSession>(endpoints.auth.register, body).then((r) => r.data),
  logout: () => apiClient.post<void>(endpoints.auth.logout).then(() => undefined),
  forgotPassword: (body: ForgotPasswordRequest) =>
    apiClient.post<void>(endpoints.auth.forgotPassword, body).then(() => undefined),
  resetPassword: (body: ResetPasswordRequest) =>
    apiClient.post<void>(endpoints.auth.resetPassword, body).then(() => undefined),
}
