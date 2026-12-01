import { useEffect } from 'react'
import { BRAND_NAME } from '@/constants/brand'

/** Keeps the document title in sync with the current page for screen readers and browser history. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${BRAND_NAME}`
  }, [title])
}
