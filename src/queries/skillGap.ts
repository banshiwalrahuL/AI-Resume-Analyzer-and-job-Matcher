import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { skillGapService } from '@/services/skillGap.service'
import type { SkillGapReport } from '@/types'
import { queryKeys } from './keys'

export const useSkillGapQuery = (targetRole?: string) =>
  useQuery({ queryKey: queryKeys.skillGap(targetRole), queryFn: () => skillGapService.getReport(targetRole) })

/** Saves learning progress with an optimistic update, rolling back if the request fails. */
export function useUpdateSkillProgressMutation(requestedRole?: string) {
  const queryClient = useQueryClient()
  const key = queryKeys.skillGap(requestedRole)

  return useMutation({
    mutationFn: ({ targetRole, skill, progressPercent }: { targetRole: string; skill: string; progressPercent: number }) =>
      skillGapService.updateProgress(targetRole, skill, progressPercent),
    onMutate: async ({ skill, progressPercent }) => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<SkillGapReport>(key)
      if (previous) {
        queryClient.setQueryData<SkillGapReport>(key, {
          ...previous,
          items: previous.items.map((item) => (item.name === skill ? { ...item, progressPercent } : item)),
        })
      }
      return { previous }
    },
    onError: (_error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(key, context.previous)
    },
  })
}
