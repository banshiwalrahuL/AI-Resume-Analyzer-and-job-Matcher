import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createSampleSettings } from '@/mocks/settings'
import { ApiError } from '@/services/api/errors'
import { settingsService } from '@/services/settings.service'
import { useAuthStore } from '@/store/auth.store'
import { renderRoute } from '@/test/renderWithProviders'
import SettingsPage from './index'

function setup() {
  vi.spyOn(settingsService, 'getSettings').mockImplementation(async () => createSampleSettings())
  return {
    updatePrivacy: vi.spyOn(settingsService, 'updatePrivacy').mockImplementation(async (patch) => ({ ...createSampleSettings().privacy, ...patch })),
    changePassword: vi.spyOn(settingsService, 'changePassword').mockResolvedValue(),
    disconnectGoogle: vi.spyOn(settingsService, 'disconnectGoogle').mockResolvedValue(),
    revokeSession: vi.spyOn(settingsService, 'revokeSession').mockResolvedValue(),
    revokeOthers: vi.spyOn(settingsService, 'revokeOtherSessions').mockResolvedValue(),
    exportData: vi.spyOn(settingsService, 'requestDataExport').mockResolvedValue({ status: 'pending', requestedAt: new Date().toISOString() }),
    deleteAccount: vi.spyOn(settingsService, 'deleteAccount').mockResolvedValue(),
  }
}

const region = (name: string) => screen.getByRole('region', { name })

describe('SettingsPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('renders every settings section', async () => {
    setup()
    renderRoute(<SettingsPage />)
    await screen.findByRole('heading', { level: 2, name: 'Account' })
    for (const name of ['Password', 'Connected Google account', 'Active sessions', 'Privacy', 'Export your data', 'Delete account']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    expect(screen.getAllByText('preview@example.com').length).toBeGreaterThan(0)
    expect(screen.getByText('Verified')).toBeInTheDocument()
  })

  it('saves privacy toggles', async () => {
    const { updatePrivacy } = setup()
    renderRoute(<SettingsPage />)
    await userEvent.click(await screen.findByRole('switch', { name: 'Share anonymous usage data' }))
    await waitFor(() => expect(updatePrivacy.mock.calls[0]?.[0]).toEqual({ anonymousUsageData: true }))
    expect(screen.getByRole('switch', { name: 'Share anonymous usage data' })).toBeChecked()
  })

  it('rolls a toggle back when saving fails', async () => {
    const { updatePrivacy } = setup()
    updatePrivacy.mockRejectedValue(new ApiError({ statusCode: 500, message: 'nope' }))
    renderRoute(<SettingsPage />)
    const toggle = await screen.findByRole('switch', { name: 'Personalized recommendations' })
    expect(toggle).toBeChecked()
    await userEvent.click(toggle)
    expect(await screen.findByText(/Could not save: nope/)).toBeInTheDocument()
    await waitFor(() => expect(screen.getByRole('switch', { name: 'Personalized recommendations' })).toBeChecked())
  })

  it('validates and submits a password change', async () => {
    const { changePassword } = setup()
    renderRoute(<SettingsPage />)
    const section = within(await screen.findByRole('region', { name: 'Password' }))
    await userEvent.type(section.getByLabelText('Current password'), 'OldPass1')
    await userEvent.type(section.getByLabelText('New password'), 'NewPass22')
    await userEvent.type(section.getByLabelText('Confirm new password'), 'Different1')
    await userEvent.click(section.getByRole('button', { name: 'Update password' }))
    expect(await section.findByText('Passwords do not match')).toBeInTheDocument()
    expect(changePassword).not.toHaveBeenCalled()
    await userEvent.clear(section.getByLabelText('Confirm new password'))
    await userEvent.type(section.getByLabelText('Confirm new password'), 'NewPass22')
    await userEvent.click(section.getByRole('button', { name: 'Update password' }))
    await waitFor(() => expect(changePassword.mock.calls[0]?.[0]).toEqual({ currentPassword: 'OldPass1', newPassword: 'NewPass22' }))
    expect(await section.findByText('Your password has been updated.')).toBeInTheDocument()
  })

  it('shows the server error when the current password is wrong', async () => {
    const { changePassword } = setup()
    changePassword.mockRejectedValue(new ApiError({ statusCode: 400, message: 'Your current password is incorrect.' }))
    renderRoute(<SettingsPage />)
    const section = within(await screen.findByRole('region', { name: 'Password' }))
    await userEvent.type(section.getByLabelText('Current password'), 'wrong')
    await userEvent.type(section.getByLabelText('New password'), 'NewPass22')
    await userEvent.type(section.getByLabelText('Confirm new password'), 'NewPass22')
    await userEvent.click(section.getByRole('button', { name: 'Update password' }))
    expect(await section.findByRole('alert')).toHaveTextContent('Your current password is incorrect.')
  })

  it('manages sessions', async () => {
    const { revokeSession, revokeOthers } = setup()
    renderRoute(<SettingsPage />)
    await screen.findByRole('heading', { name: 'Active sessions' })
    const sessions = within(region('Active sessions'))
    expect(sessions.getByText('This device')).toBeInTheDocument()
    expect(sessions.queryByRole('button', { name: /Sign out This browser/ })).not.toBeInTheDocument()
    await userEvent.click(sessions.getByRole('button', { name: 'Sign out Firefox on Linux' }))
    await waitFor(() => expect(revokeSession.mock.calls[0]?.[0]).toBe('session-2'))
    await userEvent.click(sessions.getByRole('button', { name: 'Sign out all other sessions' }))
    await waitFor(() => expect(revokeOthers).toHaveBeenCalled())
  })

  it('disconnects Google', async () => {
    const { disconnectGoogle } = setup()
    renderRoute(<SettingsPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Disconnect Google' }))
    await waitFor(() => expect(disconnectGoogle).toHaveBeenCalled())
  })

  it('explains that connecting Google is not available yet', async () => {
    setup()
    vi.spyOn(settingsService, 'getSettings').mockResolvedValue({ ...createSampleSettings(), google: { connected: false } })
    renderRoute(<SettingsPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Connect Google' }))
    expect(screen.getByRole('status')).toHaveTextContent('not available yet')
  })

  it('requests a data export', async () => {
    const { exportData } = setup()
    renderRoute(<SettingsPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Request data export' }))
    await waitFor(() => expect(exportData).toHaveBeenCalled())
  })

  it('only allows account deletion after typing DELETE, then signs out', async () => {
    const { deleteAccount } = setup()
    useAuthStore.getState().setSession({ user: { id: '1', fullName: 'T', email: 't@e.st' }, accessToken: 'x' })
    renderRoute(<SettingsPage />, { path: '/' }, [{ path: '/', element: <p>home</p> }])
    await userEvent.click(await screen.findByRole('button', { name: 'Delete my account' }))
    const dialog = await screen.findByRole('dialog', { name: 'Delete your account?' })
    const confirm = within(dialog).getByRole('button', { name: 'Delete account' })
    expect(confirm).toBeDisabled()
    await userEvent.type(within(dialog).getByLabelText('Type DELETE to confirm'), 'delete')
    expect(confirm).toBeDisabled()
    await userEvent.clear(within(dialog).getByLabelText('Type DELETE to confirm'))
    await userEvent.type(within(dialog).getByLabelText('Type DELETE to confirm'), 'DELETE')
    expect(confirm).toBeEnabled()
    await userEvent.click(confirm)
    await waitFor(() => expect(deleteAccount).toHaveBeenCalled())
    await waitFor(() => expect(useAuthStore.getState().status).toBe('unauthenticated'))
  })

  it('shows an error state when settings cannot be loaded', async () => {
    vi.spyOn(settingsService, 'getSettings').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<SettingsPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is not connected')
  })
})
