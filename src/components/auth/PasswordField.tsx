import { Eye, EyeOff, Lock } from 'lucide-react'
import { useState } from 'react'
import { GlassInput, type GlassInputProps } from '@/components/glass'

type PasswordFieldProps = Omit<GlassInputProps, 'type' | 'leading' | 'trailing'>

/** Password input with a show/hide toggle. */
export function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye

  return (
    <GlassInput
      {...props}
      type={visible ? 'text' : 'password'}
      leading={<Lock className="size-4" />}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="text-muted -mr-2 grid size-9 place-items-center rounded-lg transition-colors hover:text-(--text-primary)"
        >
          <Icon className="size-4" aria-hidden="true" />
        </button>
      }
    />
  )
}
