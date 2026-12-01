import { AccountSection, DataExportSection, GoogleSection, PrivacySection, SessionsSection } from '@/components/settings/AccountSections'
import { DeleteAccountSection } from '@/components/settings/DeleteAccountSection'
import { PasswordSection } from '@/components/settings/PasswordSection'
import { GlassPanel } from '@/components/glass'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSettingsQuery } from '@/queries/settings'
import { describeApiError } from '@/utils/errorMessage'

export default function SettingsPage() {
  usePageTitle('Settings')
  const settings = useSettingsQuery()

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="text-on-wallpaper">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Settings</h1>
        <p className="text-secondary mt-2 max-w-2xl text-base sm:text-lg">Manage your account, security and privacy.</p>
      </header>

      {settings.isPending && (
        <div role="status" aria-label="Loading settings" className="space-y-5">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-40 w-full rounded-3xl" />
          ))}
        </div>
      )}

      {settings.isError && (
        <GlassPanel variant="primary">
          <ErrorState title="Could not load your settings" message={describeApiError(settings.error)} onRetry={() => void settings.refetch()} />
        </GlassPanel>
      )}

      {settings.data && (
        <>
          <AccountSection settings={settings.data} />
          <PasswordSection />
          <GoogleSection google={settings.data.google} />
          <SessionsSection sessions={settings.data.sessions} />
          <PrivacySection privacy={settings.data.privacy} />
          <DataExportSection dataExport={settings.data.dataExport} />
          <DeleteAccountSection />
        </>
      )}
    </div>
  )
}
