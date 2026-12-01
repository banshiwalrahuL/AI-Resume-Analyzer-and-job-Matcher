import { Plus, Trash2 } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { GlassButton, GlassPanel } from '@/components/glass'

interface RepeatableSectionProps {
  title: string
  addLabel: string
  onAdd: () => void
  empty: string
  count: number
  children: ReactNode
}

/** Section with a heading, an "Add" button and an empty message. Items are rendered by the caller. */
export function RepeatableSection({ title, addLabel, onAdd, empty, count, children }: RepeatableSectionProps) {
  const id = useId()
  return (
    <GlassPanel as="section" aria-labelledby={id} variant="secondary" padding="lg" className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h2 id={id} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
        <GlassButton variant="secondary" size="sm" onClick={onAdd} leadingIcon={<Plus className="size-4" aria-hidden="true" />}>
          {addLabel}
        </GlassButton>
      </div>
      {count === 0 ? <p className="text-secondary text-sm">{empty}</p> : <div className="space-y-5">{children}</div>}
    </GlassPanel>
  )
}

export function RepeatableItem({ label, onRemove, children }: { label: string; onRemove: () => void; children: ReactNode }) {
  return (
    <fieldset className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
      <legend className="sr-only">{label}</legend>
      <div className="flex justify-end">
        <GlassButton variant="ghost" size="sm" onClick={onRemove} aria-label={`Remove ${label}`} leadingIcon={<Trash2 className="size-4" aria-hidden="true" />}>
          Remove
        </GlassButton>
      </div>
      {children}
    </fieldset>
  )
}
