import { createSampleProfile } from '@/mocks/profile'
import type { ProfileService, UserProfile } from '@/types'

/**
 * MOCK SERVICE. Same contract as `userApi`, in memory until reload. The avatar is a local object URL;
 * nothing is uploaded anywhere. Development builds only.
 */
let profile: UserProfile | undefined
const getProfile = () => (profile ??= createSampleProfile())
const delay = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

function completion(p: UserProfile): number {
  const filled = [p.fullName, p.education.length, p.experience.length, p.skills.length, p.careerInterests.length, p.preferredLocation, p.salaryExpectation, p.workPreferences.length]
  return Math.round((filled.filter(Boolean).length / filled.length) * 100)
}

export const mockProfileService: ProfileService = {
  async getProfile() {
    await delay(300)
    return { ...getProfile() }
  },
  async updateProfile(body) {
    await delay(400)
    profile = { ...getProfile(), ...body }
    profile.completionPercent = completion(profile)
    return { ...profile }
  },
  async uploadAvatar(file) {
    await delay(400)
    return { avatarUrl: URL.createObjectURL(file) }
  },
}
