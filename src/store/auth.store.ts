import { create } from 'zustand'
import type { AuthSession, User } from '@/types'

type AuthStatus = 'unauthenticated' | 'authenticated'

interface AuthState {
  status: AuthStatus
  user: User | null
  /** Held in memory only. Never persisted to localStorage; the backend phase decides on refresh-cookie strategy. */
  accessToken: string | null
  setSession: (session: AuthSession) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  status: 'unauthenticated',
  user: null,
  accessToken: null,
  setSession: ({ user, accessToken }) => set({ status: 'authenticated', user, accessToken }),
  clearSession: () => set({ status: 'unauthenticated', user: null, accessToken: null }),
}))
