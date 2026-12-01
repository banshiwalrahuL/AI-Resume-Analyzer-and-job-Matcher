import { useId } from 'react'
import { Badge } from '@/components/ui/Badge'
import type { Snippet } from '@/utils/improvement'
import { cn } from '@/utils/cn'

interface SnippetPickerProps {
  snippets: Snippet[]
  selectedId: string | undefined
  onSelect: (id: string) => void
  /** Text the user accepted, keyed by snippet id. */
  applied: Record<string, string>
}

/** Original resume text. One snippet is selected at a time (native radios for built-in keyboard support). */
export function SnippetPicker({ snippets, selectedId, onSelect, applied }: SnippetPickerProps) {
  const name = useId()

  return (
    <fieldset className="space-y-3">
      <legend className="sr-only">Choose the text to improve</legend>
      {snippets.map((snippet) => {
        const selected = snippet.id === selectedId
        const updated = applied[snippet.id]
        return (
          <label
            key={snippet.id}
            className={cn(
              'block cursor-pointer rounded-2xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--color-accent-400)',
              selected ? 'border-(--color-accent-400) bg-[#46d4dc]/10' : 'border-white/12 bg-white/5 hover:bg-white/8',
            )}
          >
            <input type="radio" name={name} value={snippet.id} checked={selected} onChange={() => onSelect(snippet.id)} className="sr-only" />
            <span className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-muted text-xs">{snippet.label}</span>
              {updated !== undefined && <Badge tone="accent">Updated</Badge>}
            </span>
            <span className="block text-sm leading-relaxed">{snippet.text}</span>
            {updated !== undefined && (
              <span className="mt-3 block rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm leading-relaxed">
                <span className="text-muted mb-1 block text-xs">Your accepted version</span>
                {updated}
              </span>
            )}
          </label>
        )
      })}
    </fieldset>
  )
}
