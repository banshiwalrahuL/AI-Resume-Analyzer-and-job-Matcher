import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as authModule from '@/services/api/auth.api'
import { renderRoute } from '@/test/renderWithProviders'
import RegisterPage from './index'

describe('RegisterPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('flags mismatched passwords and missing terms without calling the API', async () => {
    const register = vi.spyOn(authModule.authApi, 'register')
    renderRoute(<RegisterPage />)
    await userEvent.type(screen.getByLabelText('Full name'), 'Asha Rao')
    await userEvent.type(screen.getByLabelText('Email'), 'asha@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'Passw0rdOK')
    await userEvent.type(screen.getByLabelText('Confirm password'), 'Different1')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByText('Passwords do not match')).toBeInTheDocument()
    expect(screen.getByText('You must accept the terms to continue')).toBeInTheDocument()
    expect(register).not.toHaveBeenCalled()
  })

  it('updates the strength indicator as the user types', async () => {
    renderRoute(<RegisterPage />)
    await userEvent.type(screen.getByLabelText('Password'), 'Correct-Horse-Battery9')
    expect(screen.getByText('Strong')).toBeInTheDocument()
  })

  it('shows the Turnstile placeholder and Google option', () => {
    renderRoute(<RegisterPage />)
    expect(screen.getByRole('note', { name: /Turnstile placeholder/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign up with Google' })).toBeInTheDocument()
  })
})
