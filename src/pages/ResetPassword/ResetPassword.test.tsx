import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as authModule from '@/services/api/auth.api'
import { renderRoute } from '@/test/renderWithProviders'
import ResetPasswordPage from './index'

describe('ResetPasswordPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('explains when the reset link has no token', () => {
    renderRoute(<ResetPasswordPage />)
    expect(screen.getByText('Reset link not valid')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Request a new link' })).toBeInTheDocument()
  })

  it('submits the token with the new password', async () => {
    const reset = vi.spyOn(authModule.authApi, 'resetPassword').mockResolvedValue(undefined)
    renderRoute(<ResetPasswordPage />, { initialEntry: '/?token=abc123' })
    await userEvent.type(screen.getByLabelText('New password'), 'GoodPass1')
    await userEvent.type(screen.getByLabelText('Confirm new password'), 'GoodPass1')
    await userEvent.click(screen.getByRole('button', { name: 'Update password' }))
    expect(await screen.findByRole('status')).toHaveTextContent('password has been updated')
    expect(reset.mock.calls[0]?.[0]).toEqual({ token: 'abc123', password: 'GoodPass1' })
  })
})
