import { Check, LoaderCircle, X } from 'lucide-react'
import { GlassButton } from '@/components/glass'
import { ProgressBar } from '@/components/ui/ProgressBar'
import type { AnalysisStatus } from '@/types'
import { cn } from '@/utils/cn'

const steps: { status: Exclude<AnalysisStatus, 'failed'>; label: string; live: string }[] = [
  { status: 'uploading', label: 'Uploading', live: 'Uploading your resume' },
  { status: 'parsing', label: 'Parsing', live: 'Reading the document' },
  { status: 'extracting-skills', label: 'Extracting skills', live: 'Extracting skills' },
  { status: 'analyzing', label: 'Analyzing', live: 'Analyzing your resume' },
  { status: 'completed', label: 'Completed', live: 'Analysis completed' },
]

interface AnalysisProgressProps {
  status: AnalysisStatus
  /** 0-100, shown while uploading. */
  uploadProgress?: number
  /** For the failed state. */
  errorMessage?: string
  /** Which step failed; defaults to the first in-progress step. */
  onRetry?: () => void
}

/** Step indicator for the upload and analysis pipeline, announced politely to screen readers. */
export function AnalysisProgress({ status, uploadProgress, errorMessage, onRetry }: AnalysisProgressProps) {
  const failed = status === 'failed'
  const activeIndex = failed ? -1 : steps.findIndex((s) => s.status === status)
  const live = failed ? 'Analysis failed' : steps[activeIndex]?.live

  return (
    <div className="space-y-5">
      <p role="status" aria-live="polite" className="sr-only">
        {live}
      </p>
      <ol className="grid gap-3 sm:grid-cols-5">
        {steps.map((step, i) => {
          const done = !failed && (i < activeIndex || status === 'completed')
          const current = !failed && i === activeIndex && status !== 'completed'
          return (
            <li key={step.status} className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  'grid size-8 shrink-0 place-items-center rounded-full border text-xs font-semibold',
                  done && 'border-transparent bg-gradient-to-b from-[#86eaee] to-[#22b6c5] text-(--color-ink-950)',
                  current && 'border-(--color-accent-400) bg-[#46d4dc]/12 text-(--color-accent-400)',
                  !done && !current && 'border-white/20 bg-white/5 text-(--text-muted)',
                )}
              >
                {done ? <Check className="size-4" /> : current ? <LoaderCircle className="size-4 animate-spin" /> : i + 1}
              </span>
              <span className={cn('text-sm', done || current ? 'font-medium' : 'text-muted')}>
                {step.label}
                <span className="sr-only">{done ? ' (done)' : current ? ' (in progress)' : ' (waiting)'}</span>
              </span>
            </li>
          )
        })}
      </ol>
      {status === 'uploading' && uploadProgress !== undefined && (
        <ProgressBar value={uploadProgress} label="Upload progress" />
      )}
      {failed && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#ff9a9a]/35 bg-[#ff6b6b]/12 px-4 py-3">
          <p className="flex items-start gap-2.5 text-sm text-[#ffd6d6]">
            <X className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {errorMessage ?? 'The analysis failed. Please try again.'}
          </p>
          {onRetry && (
            <GlassButton variant="secondary" size="sm" onClick={onRetry}>
              Try again
            </GlassButton>
          )}
        </div>
      )}
    </div>
  )
}
