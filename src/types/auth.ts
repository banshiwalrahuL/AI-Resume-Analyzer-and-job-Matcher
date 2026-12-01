import type { User } from './user'

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  fullName: string
  email: string
  password: string
  acceptedTerms: boolean
  /** Token produced by the Cloudflare Turnstile widget; verified server-side only. */
  turnstileToken?: string
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  token: string
  password: string
}

export interface AuthSession {
  user: User
  accessToken: string
}
