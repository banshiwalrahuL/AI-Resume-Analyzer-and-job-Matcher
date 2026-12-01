import type { ApplicationStatus, JobApplication } from '@/types'

export const applicationStatuses: { id: ApplicationStatus; label: string }[] = [
  { id: 'saved', label: 'Saved' },
  { id: 'applied', label: 'Applied' },
  { id: 'shortlisted', label: 'Shortlisted' },
  { id: 'interview', label: 'Interview Scheduled' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'selected', label: 'Selected' },
]

export const statusLabel = (status: ApplicationStatus) => applicationStatuses.find((s) => s.id === status)?.label ?? status

export function groupByStatus(applications: JobApplication[]): Record<ApplicationStatus, JobApplication[]> {
  const groups: Record<ApplicationStatus, JobApplication[]> = { saved: [], applied: [], shortlisted: [], interview: [], rejected: [], selected: [] }
  for (const app of applications) groups[app.status].push(app)
  return groups
}

/** True if the application is in, or ever passed through, the given status. */
const reached = (app: JobApplication, status: ApplicationStatus) => app.status === status || app.history.some((h) => h.status === status)

export interface TrackerStats {
  total: number
  /** Applications that have moved past "saved". */
  applied: number
  /** Share of applied applications that received any reply (shortlist, interview, offer or rejection). */
  responseRate: number | null
  /** Share of applied applications that reached an interview or an offer. */
  interviewRate: number | null
  offers: number
}

export function computeTrackerStats(applications: JobApplication[]): TrackerStats {
  const applied = applications.filter((a) => a.status !== 'saved')
  const pct = (n: number) => (applied.length ? Math.round((n / applied.length) * 100) : null)
  const replied = applied.filter((a) => (['shortlisted', 'interview', 'rejected', 'selected'] as const).some((s) => reached(a, s))).length
  const interviewed = applied.filter((a) => reached(a, 'interview') || reached(a, 'selected')).length
  return {
    total: applications.length,
    applied: applied.length,
    responseRate: pct(replied),
    interviewRate: pct(interviewed),
    offers: applications.filter((a) => a.status === 'selected').length,
  }
}

const startOfWeek = (date: Date) => {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)) // Monday
  return d
}

const weekLabel = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' })

/** Number of applications submitted in each of the last `weeks` weeks (oldest first). */
export function weeklyApplicationCounts(applications: JobApplication[], now = new Date(), weeks = 8): { label: string; value: number }[] {
  const currentStart = startOfWeek(now).getTime()
  const week = 7 * 86_400_000
  const buckets = Array.from({ length: weeks }, (_, i) => {
    const start = currentStart - (weeks - 1 - i) * week
    return { start, label: weekLabel.format(new Date(start)), value: 0 }
  })
  for (const app of applications) {
    const appliedOn = app.appliedAt ?? app.history.find((h) => h.status === 'applied')?.at
    if (!appliedOn) continue
    const time = startOfWeek(new Date(appliedOn)).getTime()
    const bucket = buckets.find((b) => b.start === time)
    if (bucket) bucket.value += 1
  }
  return buckets.map(({ label, value }) => ({ label, value }))
}
