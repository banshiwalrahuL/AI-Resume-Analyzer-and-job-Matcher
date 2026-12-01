import { CircleCheck, Lightbulb, TriangleAlert, type LucideIcon } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { SectionRadar } from '@/components/charts/SectionRadar'
import { ScoreRing } from '@/components/charts/ScoreRing'
import { GlassPanel } from '@/components/glass'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { SCORE_DISCLAIMER } from '@/constants/brand'
import type { FeedbackItem, KeywordAnalysis, ResumeAnalysis, SectionAnalysis } from '@/types'
import { cn } from '@/utils/cn'

function Card({ title, children, className, tone = 'secondary' }: { title: string; children: ReactNode; className?: string; tone?: 'secondary' | 'light' }) {
  const id = useId()
  return (
    <GlassPanel as="section" aria-labelledby={id} variant={tone} className={cn('h-full', className)}>
      <h2 id={id} className="mb-4 text-sm font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </GlassPanel>
  )
}

export function ScoreSummary({ analysis }: { analysis: ResumeAnalysis }) {
  return (
    <Card title="Overall score">
      <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
        <ScoreRing value={analysis.overallScore} size={152} label={`Overall resume score: ${analysis.overallScore} out of 100`} />
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 flex justify-between text-sm">
              <span>ATS readiness (estimate)</span>
              <span className="text-secondary tabular-nums">{analysis.atsReadiness}%</span>
            </div>
            <ProgressBar value={analysis.atsReadiness} label="ATS readiness estimate" />
          </div>
          <p className="text-muted text-xs leading-relaxed">{SCORE_DISCLAIMER}</p>
        </div>
      </div>
    </Card>
  )
}

export function SectionScoresChart({ analysis }: { analysis: ResumeAnalysis }) {
  const rows = [
    { label: 'Experience', score: analysis.experience.score },
    { label: 'Education', score: analysis.education.score },
    { label: 'Projects', score: analysis.projects.score },
    { label: 'Keywords', score: analysis.keywords.score },
    { label: 'Formatting', score: analysis.formatting.score },
  ]
  return (
    <Card title="Section scores">
      <SectionRadar data={rows} />
      <dl className="sr-only">
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.score} out of 100</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

export function SkillsDetected({ skills }: { skills: ResumeAnalysis['skills'] }) {
  const group = (category: 'technical' | 'soft', title: string) => {
    const list = skills.filter((s) => s.category === category)
    if (list.length === 0) return null
    return (
      <div>
        <h3 className="text-muted mb-2 text-xs">{title}</h3>
        <ul className="flex flex-wrap gap-2">
          {list.map((skill) => (
            <li key={skill.name}>
              <Badge tone={category === 'technical' ? 'accent' : 'neutral'}>{skill.name}</Badge>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  return (
    <Card title="Skills detected">
      <div className="space-y-5">
        {group('technical', 'Technical')}
        {group('soft', 'Soft skills')}
        {skills.length === 0 && <p className="text-secondary text-sm">No skills were detected in this resume.</p>}
      </div>
    </Card>
  )
}

export function SectionCard({ title, section }: { title: string; section: SectionAnalysis }) {
  return (
    <Card title={title}>
      <div className="mb-3 flex items-center gap-3">
        <span className="text-3xl leading-none font-semibold tabular-nums">{section.score}</span>
        <span className="text-muted text-xs">out of 100</span>
      </div>
      <ProgressBar value={section.score} label={`${title} score`} className="mb-4 h-1.5" />
      <p className="text-secondary mb-4 text-sm leading-relaxed">{section.summary}</p>
      <ul className="space-y-2.5 text-sm">
        {section.findings.map((f) => (
          <li key={f.title}>
            <p className="font-medium">{f.title}</p>
            <p className="text-secondary leading-relaxed">{f.detail}</p>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function KeywordCard({ keywords }: { keywords: KeywordAnalysis }) {
  return (
    <Card title="Keyword analysis">
      <div className="mb-3 flex items-center gap-3">
        <span className="text-3xl leading-none font-semibold tabular-nums">{keywords.score}</span>
        <span className="text-muted text-xs">keyword coverage</span>
      </div>
      <ProgressBar value={keywords.score} label="Keyword coverage" className="mb-4 h-1.5" />
      <p className="text-secondary mb-4 text-sm leading-relaxed">{keywords.summary}</p>
      <div className="space-y-4">
        <div>
          <h3 className="text-muted mb-2 text-xs">Found</h3>
          <ul className="flex flex-wrap gap-2">
            {keywords.found.map((k) => (
              <li key={k}><Badge tone="accent">{k}</Badge></li>
            ))}
          </ul>
        </div>
        {keywords.missing.length > 0 && (
          <div>
            <h3 className="text-muted mb-2 text-xs">Missing</h3>
            <ul className="flex flex-wrap gap-2">
              {keywords.missing.map((k) => (
                <li key={k}><Badge tone="warm">{k}</Badge></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  )
}

const feedbackIcons: Record<'strengths' | 'weaknesses' | 'recommendations', LucideIcon> = {
  strengths: CircleCheck,
  weaknesses: TriangleAlert,
  recommendations: Lightbulb,
}
const feedbackColors = {
  strengths: 'text-(--status-success)',
  weaknesses: 'text-[#ffc46b]',
  recommendations: 'text-(--color-accent-400)',
} as const

export function FeedbackCard({ kind, title, items }: { kind: keyof typeof feedbackIcons; title: string; items: FeedbackItem[] }) {
  const Icon = feedbackIcons[kind]
  return (
    <Card title={title}>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.title} className="flex gap-3">
            <Icon className={cn('mt-0.5 size-4 shrink-0', feedbackColors[kind])} aria-hidden="true" />
            <div className="text-sm">
              <p className="font-medium">{item.title}</p>
              <p className="text-secondary mt-0.5 leading-relaxed">{item.detail}</p>
            </div>
          </li>
        ))}
        {items.length === 0 && <li className="text-secondary text-sm">Nothing to show here.</li>}
      </ul>
    </Card>
  )
}
