import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '@/utils/cn'

export interface GlassInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string
  hint?: string
  /** Error message. Sets aria-invalid and is announced to screen readers. */
  error?: string
  leading?: ReactNode
  trailing?: ReactNode
  containerClassName?: string
  ref?: Ref<HTMLInputElement>
}

export function GlassInput({
  label,
  hint,
  error,
  leading,
  trailing,
  containerClassName,
  className,
  id,
  required,
  ref,
  ...props
}: GlassInputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      <label htmlFor={inputId} className="text-sm font-medium text-(--text-primary)">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-(--status-danger)">
            *
          </span>
        )}
      </label>
      <div className="glass-field__control" data-invalid={error ? 'true' : undefined}>
        {leading && (
          <span className="text-muted flex shrink-0" aria-hidden="true">
            {leading}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn('glass-field__input', className)}
          {...props}
        />
        {trailing && <span className="flex shrink-0">{trailing}</span>}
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
