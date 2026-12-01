import { useState } from 'react'
import type { ApplicationStatus, JobApplication } from '@/types'
import { cn } from '@/utils/cn'
import { applicationStatuses, groupByStatus } from '@/utils/applications'
import { ApplicationCard } from './ApplicationCard'

interface ApplicationBoardProps {
  applications: JobApplication[]
  onMove: (id: string, status: ApplicationStatus) => void
  onEdit: (application: JobApplication) => void
}

/**
 * Kanban board. Pointer users can drag cards between columns; every card also has a "Move" menu,
 * which is the keyboard and touch alternative.
 */
export function ApplicationBoard({ applications, onMove, onEdit }: ApplicationBoardProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [overStatus, setOverStatus] = useState<ApplicationStatus | null>(null)
  const groups = groupByStatus(applications)

  const drop = (status: ApplicationStatus) => {
    const app = applications.find((a) => a.id === draggingId)
    if (app && app.status !== status) onMove(app.id, status)
    setDraggingId(null)
    setOverStatus(null)
  }

  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
      <div className="flex min-w-max gap-4">
        {applicationStatuses.map(({ id, label }) => {
          const list = groups[id]
          return (
            <section
              key={id}
              aria-labelledby={`col-${id}`}
              onDragOver={(e) => {
                e.preventDefault()
                setOverStatus(id)
              }}
              onDragLeave={() => setOverStatus((current) => (current === id ? null : current))}
              onDrop={(e) => {
                e.preventDefault()
                drop(id)
              }}
              className={cn(
                'glass glass--secondary flex w-72 shrink-0 flex-col gap-3 p-3 transition-shadow',
                overStatus === id && draggingId && 'ring-2 ring-(--color-accent-400)',
              )}
            >
              <h2 id={`col-${id}`} className="flex items-center justify-between px-1 text-sm font-semibold tracking-tight">
                {label}
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-medium tabular-nums">
                  {list.length}
                  <span className="sr-only"> applications</span>
                </span>
              </h2>
              {list.length === 0 ? (
                <p className="text-muted rounded-xl border border-dashed border-white/15 px-3 py-6 text-center text-xs">No applications here</p>
              ) : (
                <ul className="space-y-3">
                  {list.map((app) => (
                    <ApplicationCard
                      key={app.id}
                      application={app}
                      dragging={draggingId === app.id}
                      onEdit={() => onEdit(app)}
                      onMove={(status) => onMove(app.id, status)}
                      onDragStart={() => setDraggingId(app.id)}
                      onDragEnd={() => {
                        setDraggingId(null)
                        setOverStatus(null)
                      }}
                    />
                  ))}
                </ul>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
