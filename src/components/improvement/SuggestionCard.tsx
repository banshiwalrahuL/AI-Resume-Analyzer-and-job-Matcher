import { Check, Copy, Pencil, RefreshCw, X } from 'lucide-react'
import { Fragment, useState } from 'react'
import { GlassButton, GlassPanel, GlassTextarea } from '@/components/glass'
import { Badge } from '@/components/ui/Badge'
import type { Decision } from '@/hooks/useSuggestionWorkspace'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import type { ImprovementSuggestion } from '@/types'
import { hasPlaceholders, PLACEHOLDER_PATTERN } from '@/utils/improvement'

interface SuggestionCardProps {
  suggestion: ImprovementSuggestion
  decision: Decision
  regenerating: boolean
  onAccept: () => void
  onReject: () => void
  onEdit: (text: string) => void
  onRegenerate: () => void
}

/** Renders bracketed placeholders in amber so users notice what they still need to fill in. */
function SuggestedText({ text }: { text: string }) {
  return (
    <p className="text-sm leading-relaxed">
      {text.split(PLACEHOLDER_PATTERN).map((part, i) =>
        /^\[[^\]]+\]$/.test(part) ? (
          <mark key={i} className="rounded bg-[#d9a04e]/25 px-1 text-[#ffe2b3]">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </p>
  )
}

const statusBadge = {
  pending: null,
  accepted: <Badge tone="accent">Accepted</Badge>,
  rejected: <Badge tone="neutral">Rejected</Badge>,
} as const

export function SuggestionCard({ suggestion, decision, regenerating, onAccept, onReject, onEdit, onRegenerate }: SuggestionCardProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(decision.text)
  const { state: copyState, copy } = useCopyToClipboard()

  const startEdit = () => {
    setDraft(decision.text)
    setEditing(true)
  }

  return (
    <GlassPanel as="article" aria-label="AI suggestion" variant="light" padding="md" className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <p className="text-muted text-xs">Suggestion</p>
        {statusBadge[decision.status]}
      </div>

      {editing ? (
        <div className="space-y-2">
          <GlassTextarea label="Edit suggestion" value={draft} onChange={(e) => setDraft(e.target.value)} rows={5} />
          <div className="flex gap-2">
            <GlassButton
              variant="primary"
              size="sm"
              disabled={!draft.trim()}
              onClick={() => {
                onEdit(draft.trim())
                setEditing(false)
              }}
            >
              Save edit
            </GlassButton>
            <GlassButton variant="ghost" size="sm" onClick={() => setEditing(false)}>
              Cancel
            </GlassButton>
          </div>
        </div>
      ) : (
        <SuggestedText text={decision.text} />
      )}

      <p className="text-secondary text-xs leading-relaxed">
        <span className="font-medium text-(--text-primary)">Why: </span>
        {suggestion.rationale}
      </p>
      {hasPlaceholders(decision.text) && (
        <p className="text-xs text-[#ffd9a0]">Replace the highlighted brackets with real details, or delete them, before using this text.</p>
      )}

      {!editing && (
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
          <GlassButton
            variant={decision.status === 'accepted' ? 'primary' : 'secondary'}
            size="sm"
            aria-pressed={decision.status === 'accepted'}
            onClick={onAccept}
            leadingIcon={<Check className="size-4" aria-hidden="true" />}
          >
            Accept
          </GlassButton>
          <GlassButton variant="secondary" size="sm" aria-pressed={decision.status === 'rejected'} onClick={onReject} leadingIcon={<X className="size-4" aria-hidden="true" />}>
            Reject
          </GlassButton>
          <GlassButton variant="ghost" size="sm" onClick={startEdit} leadingIcon={<Pencil className="size-4" aria-hidden="true" />}>
            Edit
          </GlassButton>
          <GlassButton variant="ghost" size="sm" onClick={() => void copy(decision.text)} leadingIcon={<Copy className="size-4" aria-hidden="true" />}>
            Copy
          </GlassButton>
          <GlassButton variant="ghost" size="sm" loading={regenerating} onClick={onRegenerate} leadingIcon={<RefreshCw className="size-4" aria-hidden="true" />}>
            Regenerate
          </GlassButton>
          <span role="status" aria-live="polite" className="text-muted text-xs">
            {copyState === 'copied' ? 'Copied to clipboard' : copyState === 'failed' ? 'Copy failed. Select the text and copy it manually.' : ''}
          </span>
        </div>
      )}
    </GlassPanel>
  )
}
