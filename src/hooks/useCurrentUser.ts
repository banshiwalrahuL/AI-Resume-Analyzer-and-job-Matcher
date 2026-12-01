import { useAuthStore } from '@/store/auth.store'
import type { User } from '@/types'

/** The signed-in user. In the dev-only auth bypass, a clearly named preview user stands in. */
export function useCurrentUser(): User | null {
  const user = useAuthStore((s) => s.user)
  // Inline DEV check so the preview user is removed from production bundles.
  if (!user && import.meta.env.DEV && import.meta.env.VITE_DEV_AUTH_BYPASS === 'true') {
    return { id: 'preview', fullName: 'Preview User', email: 'preview@example.com' }
  }
  return user
}
