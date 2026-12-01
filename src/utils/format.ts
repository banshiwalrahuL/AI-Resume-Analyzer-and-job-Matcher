const dateFormatter = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' })

/** Format an ISO date string as e.g. "12 Mar 2025". Returns an empty string for invalid input. */
export function formatDate(iso: string): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date)
}

/** "3 days ago" style label for posting dates. */
export function formatRelativeDate(iso: string, now = Date.now()): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const days = Math.floor((now - date.getTime()) / 86_400_000)
  if (days <= 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 30) return `${days} days ago`
  return formatDate(iso)
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/** "₹6,00,000 – ₹9,00,000 / year" */
export function formatSalary(salary: { min: number; max: number; currency: string; period: 'year' | 'month' }): string {
  const fmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: salary.currency, maximumFractionDigits: 0 })
  return `${fmt.format(salary.min)} – ${fmt.format(salary.max)} / ${salary.period}`
}
