import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { jobsService } from '@/services/jobs.service'
import type { JobSearchQuery } from '@/types'
import { queryKeys } from './keys'

export const useJobSearchQuery = (query: JobSearchQuery) =>
  useQuery({ queryKey: queryKeys.jobs.search(query), queryFn: () => jobsService.search(query), placeholderData: keepPreviousData })

export const useJobQuery = (id: string | undefined) =>
  useQuery({ queryKey: queryKeys.jobs.detail(id ?? ''), queryFn: () => jobsService.get(id!), enabled: Boolean(id) })

export function useSaveJobMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, saved }: { id: string; saved: boolean }) => jobsService.setSaved(id, saved),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.jobs.all }),
  })
}
