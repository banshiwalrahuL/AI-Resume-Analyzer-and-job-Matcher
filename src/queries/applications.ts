import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { applicationsService } from '@/services/applications.service'
import type { JobApplication, UpdateApplicationRequest } from '@/types'
import { queryKeys } from './keys'

export const useApplicationsQuery = () => useQuery({ queryKey: queryKeys.applications, queryFn: applicationsService.list })

export function useCreateApplicationMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: applicationsService.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.applications }),
  })
}

/** Updates apply immediately (so dragging a card feels instant) and roll back if the request fails. */
export function useUpdateApplicationMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...body }: { id: string } & UpdateApplicationRequest) => applicationsService.update(id, body),
    onMutate: async ({ id, ...patch }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.applications })
      const previous = queryClient.getQueryData<JobApplication[]>(queryKeys.applications)
      queryClient.setQueryData<JobApplication[]>(queryKeys.applications, (list) => list?.map((a) => (a.id === id ? { ...a, ...patch } : a)))
      return { previous }
    },
    onError: (_error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(queryKeys.applications, context.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.applications }),
  })
}

export function useDeleteApplicationMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: applicationsService.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.applications }),
  })
}
