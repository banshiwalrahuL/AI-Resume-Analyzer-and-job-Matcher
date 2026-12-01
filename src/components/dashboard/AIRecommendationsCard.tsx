import { Bot } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { paths } from '@/routes/paths'
import type { DashboardData } from '@/types'
import { WidgetCard } from './WidgetCard'

interface GroupProps {
  title: string
  items: string[]
  to: string
  linkLabel: string
  asBadges?: boolean
}

function Group({ title, items, to, linkLabel, asBadges }: GroupProps) {
  if (items.length === 0) return null
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <h3 className="text-sm font-medium">{title}</h3>
      {asBadges ? (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {items.map((item) => (
            <li key={item}>
              <Badge tone="warm">{item}</Badge>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="text-secondary mt-3 space-y-2 text-sm leading-relaxed">
          {items.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-(--color-accent-400)" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      )}
      <Link to={to} className="text-secondary mt-3 inline-block rounded text-xs font-medium underline underline-offset-4 hover:text-(--text-primary)">
        {linkLabel}
      </Link>
    </div>
  )
}

export function AIRecommendationsCard({ data }: { data: DashboardData['aiRecommendations'] }) {
  const hasContent = Object.values(data).some((list) => list.length > 0)

  return (
    <WidgetCard title="AI recommendations" icon={Bot}>
      {hasContent ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Group title="Suggested improvements" items={data.improvements} to={paths.resumeImprovement} linkLabel="Open improvement workspace" />
          <Group title="Missing skills" items={data.missingSkills} to={paths.skillGap} linkLabel="See skill gap" asBadges />
          <Group title="Career recommendations" items={data.careers} to={paths.careerRecommendations} linkLabel="Explore careers" />
          <Group title="Learning suggestions" items={data.learning} to={paths.skillGap} linkLabel="View learning roadmap" />
        </div>
      ) : (
        <EmptyState icon={Bot} title="No recommendations yet" description="Recommendations appear after your first resume analysis." />
      )}
    </WidgetCard>
  )
}
