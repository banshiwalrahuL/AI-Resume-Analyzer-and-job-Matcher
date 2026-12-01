import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** Smooth-scrolls to the element matching the URL hash (React Router does not do this in data mode). */
export function useHashScroll() {
  const { hash, pathname } = useLocation()
  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash, pathname])
}
