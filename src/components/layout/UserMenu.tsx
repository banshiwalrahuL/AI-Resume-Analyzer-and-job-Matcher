import { LogOut, Settings, UserRound } from 'lucide-react'
import { useNavigate } from 'react-router'
import { GlassMenu } from '@/components/glass'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import { paths } from '@/routes/paths'
import { useAuthStore } from '@/store/auth.store'

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export function UserMenu() {
  const user = useCurrentUser()
  const navigate = useNavigate()
  const clearSession = useAuthStore((s) => s.clearSession)
  if (!user) return null

  return (
    <GlassMenu
      menuLabel="Account menu"
      trigger={
        <>
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-white/25 bg-gradient-to-b from-white/25 to-white/8 text-sm font-semibold">
            {initials(user.fullName)}
          </span>
          {/* The visible name (when shown) is part of the accessible name; on small screens only the sr-only text remains. */}
          <span className="sr-only">Account menu for </span>
          <span className="max-w-44 truncate text-sm font-medium max-sm:sr-only">{user.fullName}</span>
        </>
      }
      header={
        <>
          <p className="truncate text-sm font-medium">{user.fullName}</p>
          <p className="text-muted truncate text-xs">{user.email}</p>
        </>
      }
      items={[
        { label: 'Profile', icon: UserRound, to: paths.profile },
        { label: 'Settings', icon: Settings, to: paths.settings },
        {
          label: 'Log out',
          icon: LogOut,
          danger: true,
          // Server-side session revocation is added with the backend integration.
          onSelect: () => {
            clearSession()
            navigate(paths.login, { replace: true })
          },
        },
      ]}
    />
  )
}
