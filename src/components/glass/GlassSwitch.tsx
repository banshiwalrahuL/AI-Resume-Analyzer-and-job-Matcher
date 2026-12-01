import { useId, type ReactNode } from 'react'

interface GlassSwitchProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label: string
  description?: ReactNode
  disabled?: boolean
}

/** On/off setting. A real button with role="switch", so it is keyboard and screen-reader friendly. */
export function GlassSwitch({ checked, onCheckedChange, label, description, disabled }: GlassSwitchProps) {
  const uid = useId()
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p id={`${uid}-label`} className="text-sm font-medium">
          {label}
        </p>
        {description && (
          <p id={`${uid}-desc`} className="text-secondary mt-0.5 text-sm leading-relaxed">
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${uid}-label`}
        aria-describedby={description ? `${uid}-desc` : undefined}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className="glass-switch"
      >
        <span aria-hidden="true" className="glass-switch__thumb" />
      </button>
    </div>
  )
}
