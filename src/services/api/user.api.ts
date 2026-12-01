import type { ProfileService, UserProfile } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

export const userApi: ProfileService = {
  getProfile: () => apiClient.get<UserProfile>(endpoints.user.profile).then((r) => r.data),
  updateProfile: (body) => apiClient.patch<UserProfile>(endpoints.user.profile, body).then((r) => r.data),
  uploadAvatar: (file) => {
    const form = new FormData()
    form.append('file', file)
    return apiClient.post<{ avatarUrl: string }>(endpoints.user.avatar, form).then((r) => r.data)
  },
}
