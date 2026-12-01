import { Bookmark } from 'lucide-react'
import { GlassButton } from '@/components/glass'
import { useSaveJobMutation } from '@/queries/jobs'
import { describeApiError } from '@/utils/errorMessage'

interface SaveJobButtonProps {
  job: { id: string; title: string; saved: boolean }
  size?: 'sm' | 'md'
}

export function SaveJobButton({ job, size = 'sm' }: SaveJobButtonProps) {
  const save = useSaveJobMutation()
  return (
    <div>
      <GlassButton
        variant={job.saved ? 'primary' : 'secondary'}
        size={size}
        aria-pressed={job.saved}
        aria-label={`${job.saved ? 'Saved' : 'Save job'}: ${job.title}`}
        loading={save.isPending}
        leadingIcon={<Bookmark className="size-4" fill={job.saved ? 'currentColor' : 'none'} aria-hidden="true" />}
        onClick={() => save.mutate({ id: job.id, saved: !job.saved })}
      >
        {job.saved ? 'Saved' : 'Save job'}
      </GlassButton>
      {save.isError && (
        <p role="alert" className="mt-1.5 text-xs text-(--status-danger)">
          {describeApiError(save.error)}
        </p>
      )}
    </div>
  )
}
