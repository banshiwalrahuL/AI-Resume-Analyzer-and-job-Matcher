import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '@/services/api/errors'
import * as authModule from '@/services/api/auth.api'
import { renderRoute } from '@/test/renderWithProviders'
import ForgotPasswordPage from './index'

describe('ForgotPasswordPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('shows the success state after the API accepts the request', async () => {
    vi.spyOn(authModule.authApi, 'forgotPassword').mockResolvedValue(undefined)
    renderRoute(<ForgotPasswordPage />)
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.co')
    await userEvent.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(await screen.findByRole('status')).toHaveTextContent('reset link is on its way')
  })

  it('shows the failure state when the request fails', async () => {
    vi.spyOn(authModule.authApi, 'forgotPassword').mockRejectedValue(new ApiError({ statusCode: 500, message: 'Server exploded' }))
    renderRoute(<ForgotPasswordPage />)
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.co')
    await userEvent.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Server exploded')
  })
})
