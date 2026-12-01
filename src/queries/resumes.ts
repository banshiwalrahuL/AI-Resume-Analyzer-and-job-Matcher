import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { resumeService } from '@/services/resume.service'
import { IN_PROGRESS_STATUSES } from '@/types'
import { queryKeys } from './keys'

export const useResumesQuery = () => useQuery({ queryKey: queryKeys.resumes.all, queryFn: resumeService.list })

/** Polls while the resume is still being processed, then stops. */
export const useResumeQuery = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.resumes.detail(id ?? ''),
    queryFn: () => resumeService.get(id!),
    enabled: Boolean(id),
    refetchInterval: (query) => {
      const status = query.state.data?.status
      return status && IN_PROGRESS_STATUSES.includes(status) ? 1500 : false
    },
  })

export const useResumeAnalysisQuery = (id: string | undefined, enabled = true) =>
  useQuery({
    queryKey: queryKeys.resumes.analysis(id ?? ''),
    queryFn: () => resumeService.getAnalysis(id!),
    enabled: Boolean(id) && enabled,
  })

export function useUploadResumeMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ file, onProgress }: { file: File; onProgress?: (percent: number) => void }) =>
      resumeService.upload(file, onProgress),
    onSuccess: (resume) => {
      queryClient.setQueryData(queryKeys.resumes.detail(resume.id), resume)
      void queryClient.invalidateQueries({ queryKey: queryKeys.resumes.all })
    },
  })
}
