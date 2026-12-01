import { MapPin, Tag } from 'lucide-react'
import { GlassButton, GlassCheckbox, GlassDropdown, GlassInput, GlassPanel } from '@/components/glass'
import { useDebouncedField } from '@/hooks/useDebouncedField'
import type { JobFilters } from '@/schemas/jobFilters'
import { SkillFilter } from './SkillFilter'

const experienceOptions = ['Any', 'Fresher', '0-2 years', '1-3 years', '3-5 years'].map((label) => ({ value: label === 'Any' ? 'any' : label, label }))
const modeOptions = [
  { value: 'any', label: 'Any' },
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'onsite', label: 'On-site' },
]

interface JobFiltersPanelProps {
  filters: JobFilters
  /** Salary filter is offered only when listings contain salary data. */
  showSalary: boolean
  onChange: (patch: {
    title?: string
    location?: string
    experience?: string
    minSalary?: number
    locationMode?: string
    internship?: string
    skills?: string[]
  }) => void
  onClear: () => void
  activeCount: number
}

export function JobFiltersPanel({ filters, showSalary, onChange, onClear, activeCount }: JobFiltersPanelProps) {
  const [title, setTitle] = useDebouncedField(filters.title ?? '', (v) => onChange({ title: v }))
  const [location, setLocation] = useDebouncedField(filters.location ?? '', (v) => onChange({ location: v }))
  const [salary, setSalary] = useDebouncedField(filters.minSalary ? String(filters.minSalary) : '', (v) =>
    onChange({ minSalary: v && Number(v) > 0 ? Number(v) : undefined }),
  )

  return (
    <GlassPanel as="section" aria-label="Job filters" variant="secondary" padding="md" className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-tight">Filters{activeCount > 0 && <span className="text-muted font-normal"> ({activeCount} active)</span>}</h2>
        <GlassButton variant="ghost" size="sm" onClick={onClear} disabled={activeCount === 0 && !filters.q}>
          Clear all
        </GlassButton>
      </div>
      <GlassInput label="Job title" placeholder="e.g. Frontend" leading={<Tag className="size-4" />} value={title} onChange={(e) => setTitle(e.target.value)} />
      <GlassInput label="Location" placeholder="City or country" leading={<MapPin className="size-4" />} value={location} onChange={(e) => setLocation(e.target.value)} />
      <GlassDropdown
        label="Experience"
        options={experienceOptions}
        value={filters.experience ?? 'any'}
        onChange={(v) => onChange({ experience: v === 'any' ? undefined : v })}
      />
      <GlassDropdown
        label="Work mode"
        options={modeOptions}
        value={filters.locationMode ?? 'any'}
        onChange={(v) => onChange({ locationMode: v === 'any' ? undefined : v })}
      />
      {(showSalary || filters.minSalary) && (
        <GlassInput
          label="Minimum salary (per year)"
          type="number"
          inputMode="numeric"
          min={0}
          step={50000}
          placeholder="e.g. 600000"
          hint="Jobs without salary data are hidden when this is set."
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
      )}
      <GlassCheckbox checked={filters.internship === 'true'} onChange={(e) => onChange({ internship: e.target.checked ? 'true' : undefined })}>
        Internships only
      </GlassCheckbox>
      <SkillFilter skills={filters.skills} onChange={(skills) => onChange({ skills })} />
    </GlassPanel>
  )
}
