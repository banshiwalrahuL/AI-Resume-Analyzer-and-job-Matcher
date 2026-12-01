import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '@/utils/cn'

export interface GlassCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> {
  children: ReactNode
  error?: string
  ref?: Ref<HTMLInputElement>
}

export function GlassCheckbox({ children, error, className, id, ref, ...props }: GlassCheckboxProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-error`

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn('glass-checkbox mt-0.5', className)}
          {...props}
        />
        <label htmlFor={inputId} className="text-secondary cursor-pointer text-sm leading-relaxed">
          {children}
        </label>
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-xs text-(--status-danger)">
          {error}
        </p>
      )}
    </div>
  )
}
