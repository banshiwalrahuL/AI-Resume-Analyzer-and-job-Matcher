import type { ProfileFormValues } from '@/schemas/profile'
import type { UpdateProfileRequest, UserProfile } from '@/types'

/** Convert API data to the string-based values the form works with. */
export function profileToFormValues(profile: UserProfile): ProfileFormValues {
  return {
    fullName: profile.fullName,
    preferredLocation: profile.preferredLocation ?? '',
    salaryMin: profile.salaryExpectation ? String(profile.salaryExpectation.min) : '',
    salaryMax: profile.salaryExpectation ? String(profile.salaryExpectation.max) : '',
    currency: (profile.salaryExpectation?.currency as ProfileFormValues['currency'] | undefined) ?? 'INR',
    workPreferences: profile.workPreferences,
    skills: profile.skills,
    careerInterests: profile.careerInterests,
    education: profile.education.map((e) => ({
      id: e.id,
      institution: e.institution,
      degree: e.degree,
      field: e.field ?? '',
      startYear: String(e.startYear),
      endYear: e.endYear ? String(e.endYear) : '',
    })),
    experience: profile.experience.map((e) => ({
      id: e.id,
      company: e.company,
      title: e.title,
      startDate: e.startDate,
      endDate: e.endDate ?? '',
      summary: e.summary ?? '',
    })),
  }
}

/** Convert validated form values back to an API request. Empty optional fields are omitted. */
export function formValuesToRequest(values: ProfileFormValues): UpdateProfileRequest {
  return {
    fullName: values.fullName.trim(),
    preferredLocation: values.preferredLocation.trim() || undefined,
    salaryExpectation: values.salaryMin && values.salaryMax ? { min: Number(values.salaryMin), max: Number(values.salaryMax), currency: values.currency } : undefined,
    workPreferences: values.workPreferences,
    skills: values.skills,
    careerInterests: values.careerInterests,
    education: values.education.map((e) => ({
      id: e.id,
      institution: e.institution.trim(),
      degree: e.degree.trim(),
      field: e.field.trim() || undefined,
      startYear: Number(e.startYear),
      endYear: e.endYear ? Number(e.endYear) : undefined,
    })),
    experience: values.experience.map((e) => ({
      id: e.id,
      company: e.company.trim(),
      title: e.title.trim(),
      startDate: e.startDate,
      endDate: e.endDate || undefined,
      summary: e.summary.trim() || undefined,
    })),
  }
}
