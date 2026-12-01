import { useRef, useState } from 'react'
import { GlassButton } from '@/components/glass'
import { Avatar } from '@/components/ui/Avatar'
import { useUploadAvatarMutation } from '@/queries/profile'
import { MAX_AVATAR_BYTES, validateAvatarFile } from '@/schemas/profile'
import { describeApiError } from '@/utils/errorMessage'
import { formatFileSize } from '@/utils/format'

interface AvatarUploaderProps {
  name: string
  avatarUrl?: string
  onUploaded: (avatarUrl: string) => void
}

export function AvatarUploader({ name, avatarUrl, onUploaded }: AvatarUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [validationError, setValidationError] = useState<string | null>(null)
  const upload = useUploadAvatarMutation()

  const choose = (file: File | undefined) => {
    if (!file) return
    const message = validateAvatarFile(file)
    setValidationError(message)
    if (!message) upload.mutate(file, { onSuccess: ({ avatarUrl: url }) => onUploaded(url) })
  }

  const error = validationError ?? (upload.isError ? describeApiError(upload.error) : null)

  return (
    <div className="flex items-center gap-5">
      <Avatar name={name} src={avatarUrl} />
      <div className="space-y-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="sr-only"
          tabIndex={-1}
          aria-label="Choose a profile photo"
          onChange={(e) => {
            choose(e.target.files?.[0])
            e.target.value = ''
          }}
        />
        <GlassButton variant="secondary" size="sm" loading={upload.isPending} onClick={() => inputRef.current?.click()}>
          {avatarUrl ? 'Change photo' : 'Upload photo'}
        </GlassButton>
        <p className="text-muted text-xs">PNG, JPEG or WebP, up to {formatFileSize(MAX_AVATAR_BYTES)}.</p>
        {error && (
          <p role="alert" className="text-xs text-(--status-danger)">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
