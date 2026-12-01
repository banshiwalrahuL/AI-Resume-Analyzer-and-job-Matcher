import { useEffect, useRef, useState } from 'react'

/**
 * Local draft for a text field whose committed value lives elsewhere (for example the URL).
 * The draft is committed after `delay` ms without typing, and follows external changes
 * (such as "Clear filters") without an effect.
 */
export function useDebouncedField(external: string, commit: (value: string) => void, delay = 300) {
  const [draft, setDraft] = useState(external)
  const [previousExternal, setPreviousExternal] = useState(external)
  const commitRef = useRef(commit)

  useEffect(() => {
    commitRef.current = commit
  })

  if (external !== previousExternal) {
    setPreviousExternal(external)
    setDraft(external)
  }

  useEffect(() => {
    if (draft === external) return
    const timer = window.setTimeout(() => commitRef.current(draft), delay)
    return () => window.clearTimeout(timer)
  }, [draft, external, delay])

  return [draft, setDraft] as const
}
