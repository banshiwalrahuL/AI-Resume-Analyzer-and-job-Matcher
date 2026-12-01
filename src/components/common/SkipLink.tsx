/** First focusable element on the page; lets keyboard users jump past navigation. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-(--color-ink-950) focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:ring-2 focus:ring-(--color-accent-400)"
    >
      Skip to main content
    </a>
  )
}
