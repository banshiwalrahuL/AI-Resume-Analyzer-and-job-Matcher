import { useQueryClient } from '@tanstack/react-query'
import { ProfileForm } from '@/components/profile/ProfileForm'
import { GlassPanel } from '@/components/glass'
import { ErrorState } from '@/components/ui/ErrorState'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useProfileQuery } from '@/queries/profile'
import { queryKeys } from '@/queries/keys'
import type { UserProfile } from '@/types'
import { describeApiError } from '@/utils/errorMessage'

export default function ProfilePage() {
  usePageTitle('Profile')
  const profile = useProfileQuery()
  const queryClient = useQueryClient()

  const setAvatar = (avatarUrl: string) => queryClient.setQueryData<UserProfile>(queryKeys.profile, (p) => (p ? { ...p, avatarUrl } : p))

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="text-on-wallpaper">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Profile</h1>
        <p className="text-secondary mt-2 max-w-2xl text-base sm:text-lg">The more complete your profile, the better your matches and recommendations.</p>
      </header>

      {profile.isPending && (
        <div role="status" aria-label="Loading profile" className="space-y-5">
          <Skeleton className="h-16 w-full rounded-3xl" />
          <Skeleton className="h-64 w-full rounded-3xl" />
          <Skeleton className="h-48 w-full rounded-3xl" />
        </div>
      )}

      {profile.isError && (
        <GlassPanel variant="primary">
          <ErrorState title="Could not load your profile" message={describeApiError(profile.error)} onRetry={() => void profile.refetch()} />
        </GlassPanel>
      )}

      {profile.data && (
        <>
          <GlassPanel variant="secondary" padding="md" className="space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="font-medium">Profile completion</span>
              <span className="text-secondary tabular-nums">{Math.round(profile.data.completionPercent)}%</span>
            </div>
            <ProgressBar value={profile.data.completionPercent} label="Profile completion" />
          </GlassPanel>
          <ProfileForm key={profile.data.id} profile={profile.data} onAvatarUploaded={setAvatar} />
        </>
      )}
    </div>
  )
}
