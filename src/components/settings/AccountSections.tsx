import { BadgeCheck, MonitorSmartphone } from 'lucide-react'
import { useState } from 'react'
import { GlassButton, GlassSwitch } from '@/components/glass'
import { Badge } from '@/components/ui/Badge'
import { FormStatus } from '@/components/ui/FormStatus'
import { useDisconnectGoogleMutation, useRequestDataExportMutation, useRevokeOtherSessionsMutation, useRevokeSessionMutation, useUpdatePrivacyMutation } from '@/queries/settings'
import type { UserSettings } from '@/types'
import { describeApiError } from '@/utils/errorMessage'
import { formatDate } from '@/utils/format'
import { SettingsSection } from './SettingsSection'

export function AccountSection({ settings }: { settings: UserSettings }) {
  const update = useUpdatePrivacyMutation()
  return (
    <SettingsSection title="Account">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
        <div>
          <p className="text-muted text-xs">Email address</p>
          <p className="font-medium">{settings.account.email}</p>
        </div>
        {settings.account.emailVerified ? (
          <Badge tone="accent" className="gap-1.5">
            <BadgeCheck className="size-3.5" aria-hidden="true" />
            Verified
          </Badge>
        ) : (
          <Badge tone="warm">Not verified</Badge>
        )}
      </div>
      <GlassSwitch
        label="Email notifications"
        description="Product updates and reminders about your applications."
        checked={settings.privacy.emailNotifications}
        onCheckedChange={(emailNotifications) => update.mutate({ emailNotifications })}
      />
      {update.isError && <p role="alert" className="text-sm text-(--status-danger)">Could not save: {describeApiError(update.error)}</p>}
    </SettingsSection>
  )
}

export function GoogleSection({ google }: { google: UserSettings['google'] }) {
  const disconnect = useDisconnectGoogleMutation()
  const [notice, setNotice] = useState(false)

  return (
    <SettingsSection title="Connected Google account" description="Use Google to sign in without a password.">
      {google.connected ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm">
            Connected as <span className="font-medium">{google.email}</span>
          </p>
          <GlassButton variant="secondary" size="sm" loading={disconnect.isPending} onClick={() => disconnect.mutate()}>
            Disconnect Google
          </GlassButton>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-secondary text-sm">No Google account is connected.</p>
          <GlassButton variant="secondary" size="sm" onClick={() => setNotice(true)}>
            Connect Google
          </GlassButton>
          {notice && <FormStatus tone="info">Connecting Google is not available yet. It will be enabled when the backend is connected.</FormStatus>}
        </div>
      )}
      {disconnect.isError && <p role="alert" className="text-sm text-(--status-danger)">Could not disconnect: {describeApiError(disconnect.error)}</p>}
    </SettingsSection>
  )
}

export function SessionsSection({ sessions }: { sessions: UserSettings['sessions'] }) {
  const revoke = useRevokeSessionMutation()
  const revokeOthers = useRevokeOtherSessionsMutation()
  const others = sessions.filter((s) => !s.current)

  return (
    <SettingsSection title="Active sessions" description="Devices where you are signed in. Sign out of any you do not recognise.">
      <ul className="divide-y divide-white/10">
        {sessions.map((session) => (
          <li key={session.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <div className="flex items-center gap-3">
              <MonitorSmartphone className="text-muted size-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium">
                  {session.device} {session.current && <Badge tone="accent" className="ml-1.5">This device</Badge>}
                </p>
                <p className="text-muted text-xs">
                  {session.location ? `${session.location} · ` : ''}
                  Last active {formatDate(session.lastActiveAt)}
                </p>
              </div>
            </div>
            {!session.current && (
              <GlassButton variant="ghost" size="sm" loading={revoke.isPending && revoke.variables === session.id} aria-label={`Sign out ${session.device}`} onClick={() => revoke.mutate(session.id)}>
                Sign out
              </GlassButton>
            )}
          </li>
        ))}
      </ul>
      {others.length > 0 && (
        <GlassButton variant="secondary" size="sm" loading={revokeOthers.isPending} onClick={() => revokeOthers.mutate()}>
          Sign out all other sessions
        </GlassButton>
      )}
      {(revoke.isError || revokeOthers.isError) && <p role="alert" className="text-sm text-(--status-danger)">Could not sign out: {describeApiError(revoke.error ?? revokeOthers.error)}</p>}
    </SettingsSection>
  )
}

export function PrivacySection({ privacy }: { privacy: UserSettings['privacy'] }) {
  const update = useUpdatePrivacyMutation()
  return (
    <SettingsSection title="Privacy" description="Control how your information is used.">
      <GlassSwitch
        label="Personalized recommendations"
        description="Use your resume and profile to rank jobs and suggest careers. Turning this off makes results more generic."
        checked={privacy.personalizedRecommendations}
        onCheckedChange={(personalizedRecommendations) => update.mutate({ personalizedRecommendations })}
      />
      <GlassSwitch
        label="Share anonymous usage data"
        description="Help improve the product. This never includes your resume content."
        checked={privacy.anonymousUsageData}
        onCheckedChange={(anonymousUsageData) => update.mutate({ anonymousUsageData })}
      />
      {update.isError && <p role="alert" className="text-sm text-(--status-danger)">Could not save: {describeApiError(update.error)}</p>}
    </SettingsSection>
  )
}

export function DataExportSection({ dataExport }: { dataExport: UserSettings['dataExport'] }) {
  const request = useRequestDataExportMutation()
  return (
    <SettingsSection title="Export your data" description="Request a copy of your profile, resumes, analyses and applications.">
      {dataExport.status === 'pending' && (
        <FormStatus tone="info">Your export was requested{dataExport.requestedAt ? ` on ${formatDate(dataExport.requestedAt)}` : ''}. We will let you know when it is ready to download.</FormStatus>
      )}
      {dataExport.status === 'ready' && dataExport.downloadUrl && (
        <a href={dataExport.downloadUrl} className="inline-block rounded text-sm font-medium text-(--color-accent-400) underline underline-offset-4">
          Download your data
        </a>
      )}
      {dataExport.status !== 'pending' && (
        <GlassButton variant="secondary" loading={request.isPending} onClick={() => request.mutate()}>
          Request data export
        </GlassButton>
      )}
      {request.isError && <p role="alert" className="text-sm text-(--status-danger)">Could not request the export: {describeApiError(request.error)}</p>}
    </SettingsSection>
  )
}
