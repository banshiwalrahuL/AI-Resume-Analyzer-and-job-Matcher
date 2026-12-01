import { ChevronLeft, ChevronRight, SearchX, Search, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { JobCard } from '@/components/jobs/JobCard'
import { JobFiltersPanel } from '@/components/jobs/JobFiltersPanel'
import { GlassButton, GlassInput, GlassPanel } from '@/components/glass'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useDebouncedField } from '@/hooks/useDebouncedField'
import { JOBS_PAGE_SIZE, useJobFilters } from '@/hooks/useJobFilters'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useJobSearchQuery } from '@/queries/jobs'
import { describeApiError } from '@/utils/errorMessage'

export default function JobMatcherPage() {
  usePageTitle('Job Matcher')
  const { filters, query, update, clear, activeCount } = useJobFilters()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [search, setSearch] = useDebouncedField(filters.q ?? '', (q) => update({ q }))
  const jobs = useJobSearchQuery(query)

  const total = jobs.data?.total ?? 0
  const page = query.page ?? 1
  const pageCount = Math.max(1, Math.ceil(total / JOBS_PAGE_SIZE))
  const showSalary = Boolean(jobs.data?.items.some((job) => job.salary))

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="text-on-wallpaper">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Job Matcher</h1>
        <p className="text-secondary mt-2 max-w-2xl text-base sm:text-lg">
          Roles ranked by how well they fit your skills. Listings shown here are labelled by their source.
        </p>
      </header>

      <GlassPanel variant="primary" padding="sm" className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <GlassInput
            label="Search jobs"
            type="search"
            placeholder="Job title, company or skill"
            leading={<Search className="size-4" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <GlassButton
          variant="secondary"
          className="lg:hidden"
          aria-expanded={filtersOpen}
          aria-controls="job-filters"
          leadingIcon={<SlidersHorizontal className="size-4" aria-hidden="true" />}
          onClick={() => setFiltersOpen((v) => !v)}
        >
          Filters{activeCount > 0 ? ` (${activeCount})` : ''}
        </GlassButton>
      </GlassPanel>

      <div className="grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
        <div id="job-filters" className={filtersOpen ? 'block' : 'hidden lg:block'}>
          <JobFiltersPanel filters={filters} showSalary={showSalary} onChange={update} onClear={clear} activeCount={activeCount} />
        </div>

        <section aria-label="Job results" className="space-y-4">
          <p role="status" aria-live="polite" className="text-secondary text-on-wallpaper text-sm">
            {jobs.isPending ? 'Searching…' : jobs.isError ? '' : `${total} ${total === 1 ? 'job' : 'jobs'} found`}
          </p>

          {jobs.isPending && (
            <div role="status" aria-label="Loading jobs" className="space-y-4">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-44 w-full rounded-3xl" />
              ))}
            </div>
          )}

          {jobs.isError && (
            <GlassPanel variant="primary">
              <ErrorState title="Could not load jobs" message={describeApiError(jobs.error)} onRetry={() => void jobs.refetch()} />
            </GlassPanel>
          )}

          {jobs.data && jobs.data.items.length === 0 && (
            <GlassPanel variant="secondary">
              <EmptyState
                icon={SearchX}
                title="No jobs match your filters"
                description="Try removing a filter or searching with different words."
                action={<GlassButton variant="secondary" size="sm" onClick={clear}>Clear all filters</GlassButton>}
              />
            </GlassPanel>
          )}

          {jobs.data && jobs.data.items.length > 0 && (
            <div className={jobs.isPlaceholderData ? 'space-y-4 opacity-60 transition-opacity' : 'space-y-4'}>
              {jobs.data.items.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

          {jobs.data && pageCount > 1 && (
            <nav aria-label="Pagination" className="flex items-center justify-between gap-3 pt-2">
              <GlassButton variant="secondary" size="sm" disabled={page <= 1} onClick={() => update({ page: page - 1 })} leadingIcon={<ChevronLeft className="size-4" aria-hidden="true" />}>
                Previous
              </GlassButton>
              <span className="text-secondary text-on-wallpaper text-sm">
                Page {page} of {pageCount}
              </span>
              <GlassButton variant="secondary" size="sm" disabled={page >= pageCount} onClick={() => update({ page: page + 1 })} trailingIcon={<ChevronRight className="size-4" aria-hidden="true" />}>
                Next
              </GlassButton>
            </nav>
          )}
        </section>
      </div>
    </div>
  )
}
