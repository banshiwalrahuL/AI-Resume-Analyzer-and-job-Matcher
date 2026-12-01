import { ShieldCheck } from 'lucide-react'

/**
 * Visual placeholder for the Cloudflare Turnstile widget. It performs no verification.
 * The real widget is added with the backend integration, and its token is validated server-side only.
 */
export function TurnstilePlaceholder() {
  return (
    <div
      role="note"
      aria-label="Cloudflare Turnstile placeholder"
      className="flex items-center gap-3 rounded-xl border border-dashed border-white/25 bg-white/5 px-4 py-3"
    >
      <ShieldCheck className="text-muted size-5 shrink-0" aria-hidden="true" />
      <p className="text-muted min-w-0 flex-1 text-xs leading-relaxed">
        Cloudflare Turnstile placeholder. Human verification is connected with the backend.
      </p>
    </div>
  )
}
