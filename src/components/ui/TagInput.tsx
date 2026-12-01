import { Plus, X } from 'lucide-react'
import { useId, useState } from 'react'
import { GlassButton, GlassInput } from '@/components/glass'
import { Badge } from '@/components/ui/Badge'

interface TagInputProps {
  label: string
  placeholder?: string
  values: string[]
  onChange: (values: string[]) => void
  addLabel: string
  removeLabel: (value: string) => string
  listLabel: string
  hint?: string
}

/** Add free-text values as removable chips. Enter adds; duplicates are ignored (case-insensitive). */
export function TagInput({ label, placeholder, values, onChange, addLabel, removeLabel, listLabel, hint }: TagInputProps) {
  const [draft, setDraft] = useState('')
  const listId = useId()

  const add = () => {
    const value = draft.trim()
    if (value && !values.some((v) => v.toLowerCase() === value.toLowerCase())) onChange([...values, value])
    setDraft('')
  }

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2">
        <GlassInput
          containerClassName="min-w-0 flex-1"
          label={label}
          placeholder={placeholder}
          hint={hint}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              add()
            }
          }}
          aria-controls={listId}
        />
        <GlassButton variant="secondary" aria-label={addLabel} onClick={add} className="h-[2.875rem] !px-3.5">
          <Plus className="size-4" aria-hidden="true" />
        </GlassButton>
      </div>
      <ul id={listId} className="flex flex-wrap gap-2" aria-label={listLabel}>
        {values.map((value) => (
          <li key={value}>
            <Badge tone="accent" className="gap-1.5 pr-1.5">
              {value}
              <button
                type="button"
                aria-label={removeLabel(value)}
                onClick={() => onChange(values.filter((v) => v !== value))}
                className="grid size-4 place-items-center rounded-full hover:bg-white/15"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  )
}
