import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { profileService } from '@/services/profile.service'
import { queryKeys } from './keys'

export const useProfileQuery = () => useQuery({ queryKey: queryKeys.profile, queryFn: profileService.getProfile })

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: profileService.updateProfile,
    onSuccess: (profile) => {
      queryClient.setQueryData(queryKeys.profile, profile)
      // The dashboard shows profile completion.
      void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard })
    },
  })
}

export const useUploadAvatarMutation = () => useMutation({ mutationFn: profileService.uploadAvatar })
