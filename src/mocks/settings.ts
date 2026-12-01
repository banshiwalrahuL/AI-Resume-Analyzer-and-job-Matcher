import type { UserSettings } from '@/types'

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString()

/** SAMPLE DATA. Fictional devices and locations for developing the settings page. */
export function createSampleSettings(): UserSettings {
  return {
    account: { email: 'preview@example.com', emailVerified: true },
    google: { connected: true, email: 'preview@example.com' },
    sessions: [
      { id: 'session-current', device: 'This browser', location: 'Sample City', lastActiveAt: ago(0), current: true },
      { id: 'session-2', device: 'Firefox on Linux', location: 'Sample City', lastActiveAt: ago(60 * 5), current: false },
      { id: 'session-3', device: 'Safari on iPhone', location: 'Another City', lastActiveAt: ago(60 * 26), current: false },
    ],
    privacy: { personalizedRecommendations: true, anonymousUsageData: false, emailNotifications: true },
    dataExport: { status: 'idle' },
  }
}
