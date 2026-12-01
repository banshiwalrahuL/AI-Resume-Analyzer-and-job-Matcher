export interface ActiveSession {
  id: string
  /** For example "Chrome on Windows". */
  device: string
  /** Approximate location, when known. */
  location?: string
  lastActiveAt: string
  current: boolean
}

export interface PrivacySettings {
  personalizedRecommendations: boolean
  anonymousUsageData: boolean
  emailNotifications: boolean
}

export interface DataExportState {
  status: 'idle' | 'pending' | 'ready'
  requestedAt?: string
  downloadUrl?: string
}

export interface UserSettings {
  account: { email: string; emailVerified: boolean }
  google: { connected: boolean; email?: string }
  sessions: ActiveSession[]
  privacy: PrivacySettings
  dataExport: DataExportState
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

/** Contract implemented by both the REST service and the labelled mock service. */
export interface SettingsService {
  getSettings: () => Promise<UserSettings>
  updatePrivacy: (patch: Partial<PrivacySettings>) => Promise<PrivacySettings>
  changePassword: (body: ChangePasswordRequest) => Promise<void>
  disconnectGoogle: () => Promise<void>
  revokeSession: (id: string) => Promise<void>
  revokeOtherSessions: () => Promise<void>
  requestDataExport: () => Promise<DataExportState>
  /** The caller must have confirmed deletion in the UI; the backend re-verifies. */
  deleteAccount: () => Promise<void>
}
