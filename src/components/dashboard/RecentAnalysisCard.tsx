import { History } from 'lucide-react'
import { Link } from 'react-router'
import { glassButtonClass } from '@/components/glass'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { paths } from '@/routes/paths'
import type { RecentAnalysis } from '@/types'
import { formatDate } from '@/utils/format'
import { WidgetCard } from './WidgetCard'

export function RecentAnalysisCard({ data }: { data: RecentAnalysis[] }) {
  return (
    <WidgetCard title="Recent resume analysis" icon={History} action={{ label: 'All resumes', to: paths.resumeAnalyzer }}>
      {data.length === 0 ? (
        <EmptyState
          icon={History}
          title="No analyses yet"
          description="Your analysis history will appear here."
          action={<Link to={paths.resumeAnalyzer} className={glassButtonClass({ variant: 'primary', size: 'sm' })}>Analyze a resume</Link>}
        />
      ) : (
        <ul className="divide-y divide-white/10">
          {data.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{item.resumeName}</p>
                <p className="text-muted text-xs">{formatDate(item.analyzedAt)}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <Badge tone="accent" className="tabular-nums">{item.score}/100</Badge>
                <Link to={paths.resumeResults(item.id)} aria-label={`View report for ${item.resumeName}`} className="text-secondary rounded text-xs font-medium underline underline-offset-4 hover:text-(--text-primary)">
                  View report
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </WidgetCard>
  )
}
