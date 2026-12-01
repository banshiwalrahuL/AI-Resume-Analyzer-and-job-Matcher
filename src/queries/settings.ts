import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { settingsService } from '@/services/settings.service'
import type { PrivacySettings, UserSettings } from '@/types'
import { queryKeys } from './keys'

export const useSettingsQuery = () => useQuery({ queryKey: queryKeys.settings, queryFn: settingsService.getSettings })

/** Privacy toggles apply immediately and roll back if saving fails. */
export function useUpdatePrivacyMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (patch: Partial<PrivacySettings>) => settingsService.updatePrivacy(patch),
    onMutate: async (patch) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.settings })
      const previous = queryClient.getQueryData<UserSettings>(queryKeys.settings)
      queryClient.setQueryData<UserSettings>(queryKeys.settings, (s) => (s ? { ...s, privacy: { ...s.privacy, ...patch } } : s))
      return { previous }
    },
    onError: (_e, _v, context) => {
      if (context?.previous) queryClient.setQueryData(queryKeys.settings, context.previous)
    },
  })
}

const refreshSettings = (queryClient: ReturnType<typeof useQueryClient>) => queryClient.invalidateQueries({ queryKey: queryKeys.settings })

export const useChangePasswordMutation = () => useMutation({ mutationFn: settingsService.changePassword })

export function useDisconnectGoogleMutation() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: settingsService.disconnectGoogle, onSuccess: () => refreshSettings(queryClient) })
}

export function useRevokeSessionMutation() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: settingsService.revokeSession, onSuccess: () => refreshSettings(queryClient) })
}

export function useRevokeOtherSessionsMutation() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: settingsService.revokeOtherSessions, onSuccess: () => refreshSettings(queryClient) })
}

export function useRequestDataExportMutation() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: settingsService.requestDataExport, onSuccess: () => refreshSettings(queryClient) })
}

export const useDeleteAccountMutation = () => useMutation({ mutationFn: settingsService.deleteAccount })
