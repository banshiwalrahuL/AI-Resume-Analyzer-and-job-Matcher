import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { GlassButton, GlassDropdown, GlassInput, GlassModal, GlassTextarea } from '@/components/glass'
import { FormStatus } from '@/components/ui/FormStatus'
import { applicationSchema, type ApplicationFormValues } from '@/schemas/application'
import type { CreateApplicationRequest, JobApplication } from '@/types'
import { applicationStatuses, statusLabel } from '@/utils/applications'
import { describeApiError } from '@/utils/errorMessage'
import { formatDate } from '@/utils/format'

interface ApplicationDialogProps {
  open: boolean
  onClose: () => void
  /** Existing application to edit; omit to add a new one. */
  application?: JobApplication
  onSubmit: (values: CreateApplicationRequest) => void
  onDelete?: () => void
  saving: boolean
  error?: unknown
}

const emptyValues: ApplicationFormValues = { jobTitle: '', company: '', status: 'saved', appliedAt: '', interviewAt: '', notes: '' }

const toFormValues = (a?: JobApplication): ApplicationFormValues =>
  a ? { jobTitle: a.jobTitle, company: a.company, status: a.status, appliedAt: a.appliedAt ?? '', interviewAt: a.interviewAt ?? '', notes: a.notes ?? '' } : emptyValues

export function ApplicationDialog({ open, onClose, application, onSubmit, onDelete, saving, error }: ApplicationDialogProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ApplicationFormValues>({ resolver: zodResolver(applicationSchema), defaultValues: toFormValues(application) })

  const submit = handleSubmit((v) =>
    onSubmit({
      jobTitle: v.jobTitle.trim(),
      company: v.company.trim(),
      status: v.status,
      appliedAt: v.appliedAt || undefined,
      interviewAt: v.interviewAt || undefined,
      notes: v.notes.trim() || undefined,
    }),
  )

  return (
    <GlassModal
      open={open}
      onClose={onClose}
      size="lg"
      title={application ? 'Edit application' : 'Add application'}
      description={application ? undefined : 'Track a role you saved or applied for.'}
      footer={
        <>
          {application && onDelete && !confirmingDelete && (
            <GlassButton variant="danger" onClick={() => setConfirmingDelete(true)} className="mr-auto">
              Delete
            </GlassButton>
          )}
          {confirmingDelete && (
            <div className="mr-auto flex items-center gap-2">
              <span className="text-sm">Delete this application?</span>
              <GlassButton variant="danger" size="sm" onClick={onDelete} loading={saving}>
                Yes, delete
              </GlassButton>
              <GlassButton variant="ghost" size="sm" onClick={() => setConfirmingDelete(false)}>
                Keep it
              </GlassButton>
            </div>
          )}
          <GlassButton variant="ghost" onClick={onClose}>
            Cancel
          </GlassButton>
          <GlassButton type="submit" form="application-form" variant="primary" loading={saving && !confirmingDelete}>
            {application ? 'Save changes' : 'Add application'}
          </GlassButton>
        </>
      }
    >
      <form id="application-form" onSubmit={submit} noValidate className="space-y-4">
        {error !== undefined && error !== null && <FormStatus tone="error">{describeApiError(error)}</FormStatus>}
        <div className="grid gap-4 sm:grid-cols-2">
          <GlassInput label="Job title" required error={errors.jobTitle?.message} {...register('jobTitle')} />
          <GlassInput label="Company" required error={errors.company?.message} {...register('company')} />
        </div>
        <Controller control={control} name="status" render={({ field }) => <GlassDropdown label="Status" options={applicationStatuses.map((s) => ({ value: s.id, label: s.label }))} value={field.value} onChange={field.onChange} />} />
        <div className="grid gap-4 sm:grid-cols-2">
          <GlassInput label="Date applied" type="date" error={errors.appliedAt?.message} {...register('appliedAt')} />
          <GlassInput label="Interview date" type="date" error={errors.interviewAt?.message} {...register('interviewAt')} />
        </div>
        <GlassTextarea label="Notes" rows={4} error={errors.notes?.message} hint="Contacts, links, questions to prepare." {...register('notes')} />
      </form>

      {application && (
        <section aria-labelledby="history-title" className="mt-6 border-t border-white/10 pt-5">
          <h3 id="history-title" className="mb-3 text-sm font-semibold tracking-tight">
            History
          </h3>
          <ol className="space-y-2 text-sm">
            {[...application.history].reverse().map((entry) => (
              <li key={`${entry.status}-${entry.at}`} className="flex items-center justify-between gap-3">
                <span>{statusLabel(entry.status)}</span>
                <span className="text-muted text-xs">{formatDate(entry.at)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </GlassModal>
  )
}
