export type WorkMode = 'remote' | 'hybrid' | 'onsite'

export interface EducationEntry {
  id: string
  institution: string
  degree: string
  field?: string
  startYear: number
  endYear?: number
}

export interface ExperienceEntry {
  id: string
  company: string
  title: string
  startDate: string
  endDate?: string
  summary?: string
}

export interface User {
  id: string
  fullName: string
  email: string
  avatarUrl?: string
}

export interface UserProfile extends User {
  education: EducationEntry[]
  experience: ExperienceEntry[]
  skills: string[]
  careerInterests: string[]
  preferredLocation?: string
  salaryExpectation?: { min: number; max: number; currency: string }
  workPreferences: WorkMode[]
  completionPercent: number
}

export type UpdateProfileRequest = Partial<Omit<UserProfile, 'id' | 'email' | 'completionPercent'>>

/** Contract implemented by both the REST service and the labelled mock service. */
export interface ProfileService {
  getProfile: () => Promise<UserProfile>
  updateProfile: (body: UpdateProfileRequest) => Promise<UserProfile>
  uploadAvatar: (file: File) => Promise<{ avatarUrl: string }>
}
