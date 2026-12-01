import { Bell, Briefcase, LayoutDashboard, Search, Settings, Sparkles } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import {
  GlassButton,
  GlassDropdown,
  GlassInput,
  GlassModal,
  GlassNav,
  GlassPanel,
  GlassTooltip,
  type GlassNavItem,
} from '@/components/glass'
import { paths } from '@/routes/paths'

const navItems: GlassNavItem[] = [
  { to: paths.designSystem, label: 'Design system', icon: LayoutDashboard },
  { to: paths.landing, label: 'Landing', icon: Briefcase, end: true },
  { to: paths.login, label: 'Login', icon: Settings },
]

const roleOptions = [
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Developer' },
  { value: 'data', label: 'Data Analyst' },
  { value: 'unavailable', label: 'Unavailable option', disabled: true },
]

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`ds-${title}`} className="space-y-4">
      <div className="text-on-wallpaper">
        <h2 id={`ds-${title}`} className="text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <p className="text-secondary mt-1 text-sm">{description}</p>
      </div>
      {children}
    </section>
  )
}

/** Development-only showcase used to review every glass primitive in one place. */
export default function DesignSystemPage() {
  const [role, setRole] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const simulateLoading = () => {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1600)
  }

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-8 sm:py-16">
      <header className="text-on-wallpaper max-w-2xl">
        <p className="text-sm font-medium tracking-wide text-(--color-accent-400) uppercase">Design system</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Liquid Glass</h1>
        <p className="text-secondary mt-3 text-lg">
          Surfaces, controls and overlays built on one set of tokens. Development preview only.
        </p>
      </header>

      <Section title="Panels" description="Four tiers with different opacity, blur, radius and depth.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(['primary', 'secondary', 'floating', 'light'] as const).map((variant) => (
            <GlassPanel key={variant} variant={variant} padding="lg" interactive>
              <h3 className="text-lg font-semibold capitalize">{variant}</h3>
              <p className="text-secondary mt-2 text-sm">
                {variant === 'primary' && 'Main content surface with strong blur.'}
                {variant === 'secondary' && 'Nested panels and grouped content.'}
                {variant === 'floating' && 'Overlays, menus and navigation with the deepest shadow.'}
                {variant === 'light' && 'Lightweight cards and list items.'}
              </p>
            </GlassPanel>
          ))}
        </div>
      </Section>

      <Section title="Buttons" description="Variants, sizes, loading and disabled states.">
        <GlassPanel variant="secondary" padding="lg" className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <GlassButton variant="primary" leadingIcon={<Sparkles className="size-4" aria-hidden="true" />}>
              Analyze My Resume
            </GlassButton>
            <GlassButton variant="secondary">Explore Features</GlassButton>
            <GlassButton variant="ghost">Ghost</GlassButton>
            <GlassButton variant="danger">Delete account</GlassButton>
            <GlassButton variant="primary" loading={loading} onClick={simulateLoading}>
              {loading ? 'Analyzing' : 'Click to load'}
            </GlassButton>
            <GlassButton variant="secondary" disabled>
              Disabled
            </GlassButton>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <GlassButton variant="secondary" size="sm">
              Small
            </GlassButton>
            <GlassButton variant="secondary" size="md">
              Medium
            </GlassButton>
            <GlassButton variant="secondary" size="lg">
              Large
            </GlassButton>
          </div>
        </GlassPanel>
      </Section>

      <Section title="Inputs and dropdown" description="Labelled fields with hint and error states, plus a keyboard-accessible dropdown.">
        <GlassPanel variant="primary" padding="lg" className="grid gap-5 sm:grid-cols-2">
          <GlassInput label="Search jobs" placeholder="Job title or keyword" leading={<Search className="size-4" />} />
          <GlassInput label="Email" type="email" placeholder="you@example.com" hint="We never share your email." required />
          <GlassInput label="Password" type="password" defaultValue="short" error="Use at least 8 characters." />
          <GlassDropdown label="Target role" options={roleOptions} value={role} onChange={setRole} placeholder="Choose a role" />
        </GlassPanel>
      </Section>

      <Section title="Overlays" description="Modal with focus trap and Escape handling, and tooltips on hover and focus.">
        <GlassPanel variant="secondary" padding="lg" className="flex flex-wrap items-center gap-4">
          <GlassButton variant="primary" onClick={() => setModalOpen(true)}>
            Open modal
          </GlassButton>
          <GlassTooltip content="Notifications">
            <GlassButton variant="ghost" aria-label="Notifications" className="!px-3">
              <Bell className="size-5" aria-hidden="true" />
            </GlassButton>
          </GlassTooltip>
          <GlassTooltip content="Tooltip below" side="bottom">
            <GlassButton variant="secondary">Hover or focus me</GlassButton>
          </GlassTooltip>
        </GlassPanel>
      </Section>

      <Section title="Navigation" description="Vertical and horizontal variants with an animated active indicator.">
        <div className="grid items-start gap-5 lg:grid-cols-[16rem_1fr]">
          <GlassNav aria-label="Vertical example" items={navItems} />
          <GlassNav aria-label="Horizontal example" orientation="horizontal" items={navItems} className="overflow-x-auto" />
        </div>
      </Section>

      <GlassModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Discard changes?"
        description="Your edits to this resume summary have not been saved."
        footer={
          <>
            <GlassButton variant="ghost" onClick={() => setModalOpen(false)}>
              Keep editing
            </GlassButton>
            <GlassButton variant="danger" onClick={() => setModalOpen(false)}>
              Discard
            </GlassButton>
          </>
        }
      >
        <GlassInput label="Reason (optional)" placeholder="Tell us why" />
      </GlassModal>
    </div>
  )
}
