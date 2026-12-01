import { FileText } from 'lucide-react'
import { formatFileSize } from '@/utils/format'

interface ResumePreviewProps {
  file: File
  /** Object URL for the file, created and revoked by the owner of the file state. */
  previewUrl: string | null
}

/** Local preview of the selected file. PDFs render inline; DOCX cannot be previewed in the browser. */
export function ResumePreview({ file, previewUrl: url }: ResumePreviewProps) {
  const isPdf = file.name.toLowerCase().endsWith('.pdf')

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/8" aria-hidden="true">
          <FileText className="size-5 text-(--color-accent-400)" />
        </span>
        <div className="min-w-0">
          <p className="truncate font-medium">{file.name}</p>
          <p className="text-muted text-xs">
            {isPdf ? 'PDF' : 'DOCX'} · {formatFileSize(file.size)}
          </p>
        </div>
      </div>
      {isPdf && url ? (
        <iframe title={`Preview of ${file.name}`} src={url} className="h-96 w-full rounded-2xl border border-white/15 bg-white" />
      ) : (
        <p className="text-secondary rounded-2xl border border-white/10 bg-white/5 px-4 py-6 text-center text-sm">
          {isPdf ? 'Preparing preview…' : 'A preview is not available for DOCX files. The text is read when you analyze it.'}
        </p>
      )}
    </div>
  )
}
