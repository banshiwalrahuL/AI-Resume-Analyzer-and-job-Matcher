import { Plus, SquareKanban } from 'lucide-react'
import { useState } from 'react'
import { ApplicationBoard } from '@/components/tracker/ApplicationBoard'
import { ApplicationDialog } from '@/components/tracker/ApplicationDialog'
import { TrackerAnalytics } from '@/components/tracker/TrackerAnalytics'
import { GlassButton, GlassPanel } from '@/components/glass'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useApplicationsQuery, useCreateApplicationMutation, useDeleteApplicationMutation, useUpdateApplicationMutation } from '@/queries/applications'
import type { ApplicationStatus, CreateApplicationRequest, JobApplication } from '@/types'
import { statusLabel } from '@/utils/applications'
import { describeApiError } from '@/utils/errorMessage'

/** `open` is separate from the content so the dialog can animate out before unmounting its form. */
type DialogState = { key: number; open: boolean; mode: 'add' } | { key: number; open: boolean; mode: 'edit'; application: JobApplication }

export default function ApplicationTrackerPage() {
  usePageTitle('Application Tracker')
  const applications = useApplicationsQuery()
  const create = useCreateApplicationMutation()
  const update = useUpdateApplicationMutation()
  const remove = useDeleteApplicationMutation()
  const [dialog, setDialog] = useState<DialogState | null>(null)
  const [announcement, setAnnouncement] = useState('')

  const close = () => {
    setDialog((d) => (d ? { ...d, open: false } : d))
    create.reset()
    update.reset()
    remove.reset()
  }

  const move = (app: JobApplication, status: ApplicationStatus) => {
    update.mutate({ id: app.id, status })
    setAnnouncement(`${app.jobTitle} moved to ${statusLabel(status)}`)
  }

  const submit = (values: CreateApplicationRequest) => {
    if (dialog?.mode === 'edit') update.mutate({ id: dialog.application.id, ...values }, { onSuccess: close })
    else create.mutate(values, { onSuccess: close })
  }

  const list = applications.data ?? []
  const current = dialog?.mode === 'edit' ? (list.find((a) => a.id === dialog.application.id) ?? dialog.application) : undefined

  return (
    <div className="mx-auto max-w-[96rem] space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="text-on-wallpaper">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Application Tracker</h1>
          <p className="text-secondary mt-2 max-w-2xl text-base sm:text-lg">Keep every application in one place and see how your search is going.</p>
        </div>
        <GlassButton variant="primary" leadingIcon={<Plus className="size-4" aria-hidden="true" />} onClick={() => setDialog({ key: Date.now(), open: true, mode: 'add' })}>
          Add application
        </GlassButton>
      </header>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
      {update.isError && (
        <p role="alert" className="text-sm text-(--status-danger)">
          Could not update the application: {describeApiError(update.error)}
        </p>
      )}

      {applications.isPending && (
        <div role="status" aria-label="Loading applications" className="flex gap-4 overflow-hidden">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-72 w-72 shrink-0 rounded-3xl" />
          ))}
        </div>
      )}

      {applications.isError && (
        <GlassPanel variant="primary">
          <ErrorState title="Could not load your applications" message={describeApiError(applications.error)} onRetry={() => void applications.refetch()} />
        </GlassPanel>
      )}

      {applications.data && list.length === 0 && (
        <GlassPanel variant="primary">
          <EmptyState
            icon={SquareKanban}
            title="No applications yet"
            description="Add a role you saved or applied for to start tracking it."
            action={<GlassButton variant="primary" size="sm" onClick={() => setDialog({ key: Date.now(), open: true, mode: 'add' })}>Add your first application</GlassButton>}
          />
        </GlassPanel>
      )}

      {list.length > 0 && (
        <>
          <ApplicationBoard applications={list} onMove={(id, status) => { const app = list.find((a) => a.id === id); if (app) move(app, status) }} onEdit={(application) => setDialog({ key: Date.now(), open: true, mode: 'edit', application })} />
          <TrackerAnalytics applications={list} />
        </>
      )}

      {dialog && (
        <ApplicationDialog
          key={dialog.key}
          open={dialog.open}
          onClose={close}
          application={current}
          onSubmit={submit}
          onDelete={current ? () => remove.mutate(current.id, { onSuccess: close }) : undefined}
          saving={create.isPending || update.isPending || remove.isPending}
          error={create.error ?? update.error ?? remove.error}
        />
      )}
    </div>
  )
}
