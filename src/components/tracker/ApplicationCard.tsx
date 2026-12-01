import { CalendarClock, CalendarDays, MoveRight, Pencil } from 'lucide-react'
import { GlassMenu } from '@/components/glass'
import type { ApplicationStatus, JobApplication } from '@/types'
import { cn } from '@/utils/cn'
import { applicationStatuses } from '@/utils/applications'
import { formatDate } from '@/utils/format'

interface ApplicationCardProps {
  application: JobApplication
  dragging: boolean
  onEdit: () => void
  onMove: (status: ApplicationStatus) => void
  onDragStart: () => void
  onDragEnd: () => void
}

export function ApplicationCard({ application, dragging, onEdit, onMove, onDragStart, onDragEnd }: ApplicationCardProps) {
  const { jobTitle, company, status, appliedAt, interviewAt, notes } = application

  return (
    <li>
      <article
        draggable
        onDragStart={(e) => {
          e.dataTransfer.setData('text/plain', application.id)
          e.dataTransfer.effectAllowed = 'move'
          onDragStart()
        }}
        onDragEnd={onDragEnd}
        aria-label={`${jobTitle} at ${company}`}
        className={cn('cursor-grab space-y-3 rounded-2xl border border-white/12 bg-[rgb(11_17_30/0.55)] p-3.5 shadow-sm active:cursor-grabbing', dragging && 'opacity-40')}
      >
        <div>
          <h3 className="text-sm leading-snug font-semibold">{jobTitle}</h3>
          <p className="text-secondary text-xs">{company}</p>
        </div>
        {(appliedAt || interviewAt) && (
          <ul className="text-muted space-y-1 text-xs">
            {appliedAt && (
              <li className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5" aria-hidden="true" />
                Applied {formatDate(appliedAt)}
              </li>
            )}
            {interviewAt && (
              <li className="flex items-center gap-1.5 text-(--color-accent-400)">
                <CalendarClock className="size-3.5" aria-hidden="true" />
                Interview {formatDate(interviewAt)}
              </li>
            )}
          </ul>
        )}
        {notes && <p className="text-secondary line-clamp-2 text-xs leading-relaxed">{notes}</p>}
        <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Edit ${jobTitle} at ${company}`}
            className="text-secondary inline-flex items-center gap-1.5 rounded-lg px-1.5 py-1 text-xs font-medium hover:bg-white/8 hover:text-(--text-primary)"
          >
            <Pencil className="size-3.5" aria-hidden="true" />
            Edit
          </button>
          <GlassMenu
            triggerLabel={`Move ${jobTitle} to another status`}
            menuLabel={`Move ${jobTitle} to`}
            trigger={
              <span className="flex items-center gap-1.5 text-xs">
                Move <MoveRight className="size-3.5" aria-hidden="true" />
              </span>
            }
            items={applicationStatuses.filter((s) => s.id !== status).map((s) => ({ label: s.label, onSelect: () => onMove(s.id) }))}
            className="[&>button]:!h-8 [&>button]:!rounded-lg [&>button]:!p-1.5 [&>button]:!pr-2"
          />
        </div>
      </article>
    </li>
  )
}
