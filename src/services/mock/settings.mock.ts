import { createSampleSettings } from '@/mocks/settings'
import type { SettingsService, UserSettings } from '@/types'
import { ApiError } from '../api/errors'

/** MOCK SERVICE. Same contract as `settingsApi`, in memory until reload. Development builds only. */
let settings: UserSettings | undefined
const get = () => (settings ??= createSampleSettings())
const delay = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

export const mockSettingsService: SettingsService = {
  async getSettings() {
    await delay(300)
    const s = get()
    return { ...s, sessions: [...s.sessions] }
  },
  async updatePrivacy(patch) {
    await delay(200)
    get().privacy = { ...get().privacy, ...patch }
    return { ...get().privacy }
  },
  async changePassword({ currentPassword }) {
    await delay(500)
    // Lets the failure state be exercised: any current password containing "wrong" is rejected.
    if (currentPassword.toLowerCase().includes('wrong')) throw new ApiError({ statusCode: 400, message: 'Your current password is incorrect.' })
  },
  async disconnectGoogle() {
    await delay(300)
    get().google = { connected: false }
  },
  async revokeSession(id) {
    await delay(250)
    get().sessions = get().sessions.filter((s) => s.id !== id || s.current)
  },
  async revokeOtherSessions() {
    await delay(300)
    get().sessions = get().sessions.filter((s) => s.current)
  },
  async requestDataExport() {
    await delay(400)
    get().dataExport = { status: 'pending', requestedAt: new Date().toISOString() }
    return { ...get().dataExport }
  },
  async deleteAccount() {
    await delay(500)
  },
}
