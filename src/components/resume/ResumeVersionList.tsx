import { FileText } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { paths } from '@/routes/paths'
import type { AnalysisStatus, Resume } from '@/types'
import { formatDate, formatFileSize } from '@/utils/format'

const statusLabel: Record<AnalysisStatus, string> = {
  uploading: 'Uploading',
  parsing: 'Parsing',
  'extracting-skills': 'Extracting skills',
  analyzing: 'Analyzing',
  completed: 'Completed',
  failed: 'Failed',
}

export function ResumeStatusBadge({ status }: { status: AnalysisStatus }) {
  return <Badge tone={status === 'completed' ? 'accent' : status === 'failed' ? 'danger' : 'warm'}>{statusLabel[status]}</Badge>
}

export function ResumeVersionList({ resumes }: { resumes: Resume[] }) {
  if (resumes.length === 0) {
    return <EmptyState icon={FileText} title="No resumes yet" description="Upload your first resume to start. Each upload is saved as a new version." />
  }

  return (
    <ul className="divide-y divide-white/10">
      {resumes.map((resume) => (
        <li key={resume.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/8 text-xs font-semibold" aria-hidden="true">
              v{resume.version}
            </span>
            <div className="min-w-0">
              <p className="truncate font-medium">{resume.name}</p>
              <p className="text-muted text-xs">
                Version {resume.version} · {formatDate(resume.uploadedAt)} · {formatFileSize(resume.sizeBytes)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {resume.overallScore !== undefined && <Badge tone="neutral" className="tabular-nums">{resume.overallScore}/100</Badge>}
            <ResumeStatusBadge status={resume.status} />
            <Link
              to={paths.resumeDetails(resume.id)}
              aria-label={`View details for ${resume.name}`}
              className="text-secondary rounded text-xs font-medium underline underline-offset-4 hover:text-(--text-primary)"
            >
              Details
            </Link>
            {resume.status === 'completed' && (
              <Link
                to={paths.resumeResults(resume.id)}
                aria-label={`View results for ${resume.name}`}
                className="rounded text-xs font-medium text-(--color-accent-400) underline underline-offset-4"
              >
                Results
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
