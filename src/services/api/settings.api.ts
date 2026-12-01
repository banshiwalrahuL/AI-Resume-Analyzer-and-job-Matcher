import type { DataExportState, PrivacySettings, SettingsService, UserSettings } from '@/types'
import { apiClient } from './client'
import { endpoints } from './endpoints'

const e = endpoints.settings

export const settingsApi: SettingsService = {
  getSettings: () => apiClient.get<UserSettings>(e.root).then((r) => r.data),
  updatePrivacy: (patch) => apiClient.patch<PrivacySettings>(e.privacy, patch).then((r) => r.data),
  changePassword: (body) => apiClient.post<void>(e.password, body).then(() => undefined),
  disconnectGoogle: () => apiClient.delete<void>(e.google).then(() => undefined),
  revokeSession: (id) => apiClient.delete<void>(e.session(id)).then(() => undefined),
  revokeOtherSessions: () => apiClient.delete<void>(e.otherSessions).then(() => undefined),
  requestDataExport: () => apiClient.post<DataExportState>(e.dataExport).then((r) => r.data),
  deleteAccount: () => apiClient.delete<void>(e.account).then(() => undefined),
}
