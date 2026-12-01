import { Layers } from 'lucide-react'
import { SkillDonut } from '@/components/charts/SkillDonut'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { paths } from '@/routes/paths'
import type { DashboardData, SkillLevel } from '@/types'
import { WidgetCard } from './WidgetCard'

function SkillGroup({ title, skills }: { title: string; skills: SkillLevel[] }) {
  if (skills.length === 0) return null
  return (
    <div>
      <h3 className="text-muted mb-3 text-xs">{title}</h3>
      <ul className="space-y-3">
        {skills.map((skill) => (
          <li key={skill.name}>
            <div className="mb-1.5 flex justify-between text-sm">
              <span>{skill.name}</span>
              <span className="text-muted tabular-nums">{skill.level}%</span>
            </div>
            <ProgressBar value={skill.level} label={`${skill.name} proficiency`} className="h-1.5" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SkillsOverviewCard({ data }: { data: DashboardData['skills'] }) {
  return (
    <WidgetCard title="Skills overview" icon={Layers} action={{ label: 'Skill gap', to: paths.skillGap }}>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="space-y-6">
          <SkillDonut data={data.distribution} />
          {data.toImprove.length > 0 && (
            <div>
              <h3 className="text-muted mb-2 text-xs">Skills to improve</h3>
              <ul className="flex flex-wrap gap-2">
                {data.toImprove.map((skill) => (
                  <li key={skill}>
                    <Badge tone="warm">{skill}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="space-y-6">
          <SkillGroup title="Technical skills" skills={data.technical} />
          <SkillGroup title="Soft skills" skills={data.soft} />
        </div>
      </div>
    </WidgetCard>
  )
}
