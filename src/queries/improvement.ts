import { useMutation, useQuery } from '@tanstack/react-query'
import { improvementService } from '@/services/improvement.service'
import type { ImprovementRequest } from '@/types'
import { queryKeys } from './keys'

export const useResumeContentQuery = (resumeId: string | undefined) =>
  useQuery({
    queryKey: queryKeys.resumeContent(resumeId ?? ''),
    queryFn: () => improvementService.getContent(resumeId!),
    enabled: Boolean(resumeId),
  })

export const useSuggestMutation = () => useMutation({ mutationFn: (request: ImprovementRequest) => improvementService.suggest(request) })
