import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { jobFiltersSchema, type JobFilters } from '@/schemas/jobFilters'
import type { JobSearchQuery } from '@/types'

export const JOBS_PAGE_SIZE = 5

type FilterPatch = Partial<Record<Exclude<keyof JobFilters, 'skills' | 'page' | 'minSalary'>, string | undefined>> & {
  minSalary?: number | undefined
  skills?: string[]
  page?: number
}

/** Job search filters stored in the URL so views can be shared, bookmarked and restored with Back. */
export function useJobFilters() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => jobFiltersSchema.parse(Object.fromEntries(params)), [params])

  const update = useCallback(
    (patch: FilterPatch) =>
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          for (const [key, raw] of Object.entries(patch)) {
            const value = Array.isArray(raw) ? raw.join(',') : raw === undefined ? '' : String(raw)
            if (value) next.set(key, value)
            else next.delete(key)
          }
          // Any filter change returns to the first page.
          if (!('page' in patch)) next.delete('page')
          return next
        },
        { replace: true },
      ),
    [setParams],
  )

  const clear = useCallback(() => setParams({}, { replace: true }), [setParams])

  const query: JobSearchQuery = {
    q: filters.q || undefined,
    title: filters.title || undefined,
    location: filters.location || undefined,
    experience: filters.experience || undefined,
    minSalary: filters.minSalary,
    locationMode: filters.locationMode,
    type: filters.internship ? 'internship' : undefined,
    skills: filters.skills.length ? filters.skills : undefined,
    page: filters.page ?? 1,
    pageSize: JOBS_PAGE_SIZE,
  }

  const activeCount = [filters.title, filters.location, filters.experience, filters.minSalary, filters.locationMode, filters.internship, filters.skills.length ? 'x' : undefined].filter(Boolean).length

  return { filters, query, update, clear, activeCount }
}
