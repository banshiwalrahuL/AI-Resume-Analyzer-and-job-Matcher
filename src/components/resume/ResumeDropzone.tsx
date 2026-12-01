import { UploadCloud } from 'lucide-react'
import { useId, useRef, useState, type DragEvent } from 'react'
import { GlassButton } from '@/components/glass'
import { MAX_RESUME_BYTES } from '@/schemas/resume'
import { formatFileSize } from '@/utils/format'
import { cn } from '@/utils/cn'

interface ResumeDropzoneProps {
  onFileSelected: (file: File) => void
  disabled?: boolean
  error?: string | null
}

/** Drag-and-drop target with a keyboard-accessible "Browse files" button. */
export function ResumeDropzone({ onFileSelected, disabled = false, error }: ResumeDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const uid = useId()
  const errorId = `${uid}-error`
  const [dragging, setDragging] = useState(false)

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0]
    if (file) onFileSelected(file)
  }

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(false)
    if (!disabled) handleFiles(e.dataTransfer.files)
  }

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault()
          if (!disabled) setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          'flex flex-col items-center gap-4 rounded-3xl border-2 border-dashed px-6 py-12 text-center transition-colors',
          dragging ? 'border-(--color-accent-400) bg-[#46d4dc]/10' : 'border-white/22 bg-white/4',
          disabled && 'opacity-60',
        )}
      >
        <span className="grid size-14 place-items-center rounded-2xl border border-white/20 bg-white/8" aria-hidden="true">
          <UploadCloud className="size-6 text-(--color-accent-400)" />
        </span>
        <div>
          <p className="text-lg font-medium">{dragging ? 'Drop your resume here' : 'Drag and drop your resume'}</p>
          <p className="text-secondary mt-1 text-sm">PDF or DOCX, up to {formatFileSize(MAX_RESUME_BYTES)}</p>
        </div>
        <input
          ref={inputRef}
          id={`${uid}-input`}
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="sr-only"
          tabIndex={-1}
          aria-label="Choose a resume file"
          aria-describedby={error ? errorId : undefined}
          disabled={disabled}
          onChange={(e) => {
            handleFiles(e.target.files)
            e.target.value = ''
          }}
        />
        <GlassButton variant="secondary" disabled={disabled} onClick={() => inputRef.current?.click()}>
          Browse files
        </GlassButton>
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-sm text-(--status-danger)">
          {error}
        </p>
      )}
    </div>
  )
}
