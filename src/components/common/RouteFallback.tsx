/** Shown while a lazy route chunk loads. Announced politely to assistive tech. */
export function RouteFallback() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[40vh] place-items-center text-sm text-white/70">
      <span className="animate-pulse">Loading…</span>
    </div>
  )
}
