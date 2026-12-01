import { useId, type Ref, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export interface GlassTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  hint?: string
  error?: string
  containerClassName?: string
  ref?: Ref<HTMLTextAreaElement>
}

export function GlassTextarea({ label, hint, error, containerClassName, className, id, required, rows = 4, ref, ...props }: GlassTextareaProps) {
  const autoId = useId()
  const textareaId = id ?? autoId
  const hintId = `${textareaId}-hint`
  const errorId = `${textareaId}-error`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      <label htmlFor={textareaId} className="text-sm font-medium text-(--text-primary)">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-(--status-danger)">
            *
          </span>
        )}
      </label>
      <div className="glass-field__control items-stretch" data-invalid={error ? 'true' : undefined}>
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn('glass-field__input resize-y leading-relaxed', className)}
          {...props}
        />
      </div>
      {hint && !error && (
        <p id={hintId} className="text-muted text-xs">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-(--status-danger)">
          {error}
        </p>
      )}
    </div>
  )
}
