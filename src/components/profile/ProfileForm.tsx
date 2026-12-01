import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { AvatarUploader } from '@/components/profile/AvatarUploader'
import { RepeatableItem, RepeatableSection } from '@/components/profile/RepeatableSection'
import { GlassButton, GlassCheckbox, GlassDropdown, GlassInput, GlassPanel, GlassTextarea } from '@/components/glass'
import { FormStatus } from '@/components/ui/FormStatus'
import { TagInput } from '@/components/ui/TagInput'
import { useUpdateProfileMutation } from '@/queries/profile'
import { profileSchema, type ProfileFormValues } from '@/schemas/profile'
import type { UserProfile, WorkMode } from '@/types'
import { applyServerFieldErrors, describeApiError } from '@/utils/errorMessage'
import { formValuesToRequest, profileToFormValues } from '@/utils/profile'

const workModes: { id: WorkMode; label: string }[] = [
  { id: 'remote', label: 'Remote' },
  { id: 'hybrid', label: 'Hybrid' },
  { id: 'onsite', label: 'On-site' },
]
const currencies = ['INR', 'USD', 'EUR', 'GBP'].map((c) => ({ value: c, label: c }))

interface ProfileFormProps {
  profile: UserProfile
  onAvatarUploaded: (avatarUrl: string) => void
}

export function ProfileForm({ profile, onAvatarUploaded }: ProfileFormProps) {
  const update = useUpdateProfileMutation()
  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({ resolver: zodResolver(profileSchema), mode: 'onTouched', defaultValues: profileToFormValues(profile) })
  const education = useFieldArray({ control, name: 'education' })
  const experience = useFieldArray({ control, name: 'experience' })

  const onSubmit = handleSubmit((values) =>
    update.mutate(formValuesToRequest(values), {
      onSuccess: (saved) => reset(profileToFormValues(saved)),
      onError: (error) => applyServerFieldErrors(error, setError, ['fullName', 'preferredLocation']),
    }),
  )

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <GlassPanel as="section" aria-labelledby="basics-title" variant="primary" padding="lg" className="space-y-6">
        <h2 id="basics-title" className="text-lg font-semibold tracking-tight">
          Basics
        </h2>
        <AvatarUploader name={profile.fullName} avatarUrl={profile.avatarUrl} onUploaded={onAvatarUploaded} />
        <div className="grid gap-4 sm:grid-cols-2">
          <GlassInput label="Full name" required autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
          <GlassInput label="Email" value={profile.email} readOnly hint="To change your email, contact support." />
        </div>
      </GlassPanel>

      <RepeatableSection
        title="Education"
        addLabel="Add education"
        count={education.fields.length}
        empty="No education added yet."
        onAdd={() => education.append({ id: `new-${Date.now()}`, institution: '', degree: '', field: '', startYear: '', endYear: '' })}
      >
        {education.fields.map((field, i) => (
          <RepeatableItem key={field.id} label={`education entry ${i + 1}`} onRemove={() => education.remove(i)}>
            <div className="grid gap-4 sm:grid-cols-2">
              <GlassInput label="Institution" required error={errors.education?.[i]?.institution?.message} {...register(`education.${i}.institution`)} />
              <GlassInput label="Degree" required error={errors.education?.[i]?.degree?.message} {...register(`education.${i}.degree`)} />
              <GlassInput label="Field of study" {...register(`education.${i}.field`)} />
              <div className="grid grid-cols-2 gap-4">
                <GlassInput label="Start year" inputMode="numeric" placeholder="2024" error={errors.education?.[i]?.startYear?.message} {...register(`education.${i}.startYear`)} />
                <GlassInput label="End year" inputMode="numeric" placeholder="2026" error={errors.education?.[i]?.endYear?.message} {...register(`education.${i}.endYear`)} />
              </div>
            </div>
          </RepeatableItem>
        ))}
      </RepeatableSection>

      <RepeatableSection
        title="Experience"
        addLabel="Add experience"
        count={experience.fields.length}
        empty="No experience added yet."
        onAdd={() => experience.append({ id: `new-${Date.now()}`, company: '', title: '', startDate: '', endDate: '', summary: '' })}
      >
        {experience.fields.map((field, i) => (
          <RepeatableItem key={field.id} label={`experience entry ${i + 1}`} onRemove={() => experience.remove(i)}>
            <div className="grid gap-4 sm:grid-cols-2">
              <GlassInput label="Company" required error={errors.experience?.[i]?.company?.message} {...register(`experience.${i}.company`)} />
              <GlassInput label="Job title" required error={errors.experience?.[i]?.title?.message} {...register(`experience.${i}.title`)} />
              <GlassInput label="Start month" type="month" error={errors.experience?.[i]?.startDate?.message} {...register(`experience.${i}.startDate`)} />
              <GlassInput label="End month" type="month" hint="Leave empty if this is your current role." error={errors.experience?.[i]?.endDate?.message} {...register(`experience.${i}.endDate`)} />
            </div>
            <GlassTextarea label="What you did" rows={3} error={errors.experience?.[i]?.summary?.message} {...register(`experience.${i}.summary`)} />
          </RepeatableItem>
        ))}
      </RepeatableSection>

      <GlassPanel as="section" aria-labelledby="skills-title" variant="secondary" padding="lg" className="grid gap-8 md:grid-cols-2">
        <h2 id="skills-title" className="sr-only">
          Skills and interests
        </h2>
        <Controller
          control={control}
          name="skills"
          render={({ field }) => (
            <TagInput label="Skills" placeholder="e.g. React" values={field.value} onChange={field.onChange} addLabel="Add skill" removeLabel={(v) => `Remove skill ${v}`} listLabel="Your skills" />
          )}
        />
        <Controller
          control={control}
          name="careerInterests"
          render={({ field }) => (
            <TagInput label="Career interests" placeholder="e.g. Frontend Developer" values={field.value} onChange={field.onChange} addLabel="Add interest" removeLabel={(v) => `Remove interest ${v}`} listLabel="Your career interests" />
          )}
        />
      </GlassPanel>

      <GlassPanel as="section" aria-labelledby="prefs-title" variant="secondary" padding="lg" className="space-y-6">
        <h2 id="prefs-title" className="text-lg font-semibold tracking-tight">
          Job preferences
        </h2>
        <GlassInput label="Preferred location" placeholder="City or country" error={errors.preferredLocation?.message} {...register('preferredLocation')} />
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">Salary expectations (per year)</legend>
          <div className="grid gap-4 sm:grid-cols-3">
            <GlassInput label="Minimum" inputMode="numeric" placeholder="600000" error={errors.salaryMin?.message} {...register('salaryMin')} />
            <GlassInput label="Maximum" inputMode="numeric" placeholder="900000" error={errors.salaryMax?.message} {...register('salaryMax')} />
            <Controller control={control} name="currency" render={({ field }) => <GlassDropdown label="Currency" options={currencies} value={field.value} onChange={field.onChange} />} />
          </div>
        </fieldset>
        <Controller
          control={control}
          name="workPreferences"
          render={({ field }) => (
            <fieldset className="space-y-3">
              <legend className="text-sm font-medium">Work preferences</legend>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                {workModes.map((mode) => (
                  <GlassCheckbox
                    key={mode.id}
                    checked={field.value.includes(mode.id)}
                    onChange={(e) => field.onChange(e.target.checked ? [...field.value, mode.id] : field.value.filter((m) => m !== mode.id))}
                  >
                    {mode.label}
                  </GlassCheckbox>
                ))}
              </div>
            </fieldset>
          )}
        />
      </GlassPanel>

      <GlassPanel variant="floating" padding="sm" className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1 px-2 text-sm" role="status" aria-live="polite">
          {update.isError ? (
            <span className="text-(--status-danger)">Could not save: {describeApiError(update.error)}</span>
          ) : update.isSuccess && !isDirty ? (
            <span className="text-(--status-success)">Profile saved.</span>
          ) : isDirty ? (
            <span className="text-secondary">You have unsaved changes.</span>
          ) : (
            <span className="text-muted">No changes.</span>
          )}
        </div>
        <div className="flex gap-2">
          <GlassButton variant="ghost" disabled={!isDirty || update.isPending} onClick={() => { reset(profileToFormValues(profile)); update.reset() }}>
            Discard
          </GlassButton>
          <GlassButton type="submit" variant="primary" loading={update.isPending} disabled={!isDirty}>
            Save profile
          </GlassButton>
        </div>
      </GlassPanel>
      {Object.keys(errors).length > 0 && <FormStatus tone="error">Some fields need attention. Check the highlighted fields above.</FormStatus>}
    </form>
  )
}
