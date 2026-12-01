import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '@/services/api/errors'
import * as authModule from '@/services/api/auth.api'
import { useAuthStore } from '@/store/auth.store'
import { renderRoute } from '@/test/renderWithProviders'
import LoginPage from './index'

const dashboard = [{ path: '/dashboard', element: <p>dashboard page</p> }]

describe('LoginPage', () => {
  beforeEach(() => {
    useAuthStore.getState().clearSession()
    vi.restoreAllMocks()
  })

  it('shows validation errors and does not call the API for empty input', async () => {
    const login = vi.spyOn(authModule.authApi, 'login')
    renderRoute(<LoginPage />)
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }))
    expect(await screen.findByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
    expect(login).not.toHaveBeenCalled()
  })

  it('toggles password visibility', async () => {
    renderRoute(<LoginPage />)
    const field = screen.getByLabelText('Password')
    expect(field).toHaveAttribute('type', 'password')
    await userEvent.click(screen.getByRole('button', { name: 'Show password' }))
    expect(field).toHaveAttribute('type', 'text')
  })

  it('shows a clear error when the backend is unreachable', async () => {
    vi.spyOn(authModule.authApi, 'login').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<LoginPage />)
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.co')
    await userEvent.type(screen.getByLabelText('Password'), 'secret123')
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is not connected')
    expect(useAuthStore.getState().status).toBe('unauthenticated')
  })

  it('stores the session and navigates after a successful response', async () => {
    vi.spyOn(authModule.authApi, 'login').mockResolvedValue({
      user: { id: '1', fullName: 'Test', email: 'a@b.co' },
      accessToken: 'token',
    })
    renderRoute(<LoginPage />, { path: '/' }, dashboard)
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.co')
    await userEvent.type(screen.getByLabelText('Password'), 'secret123')
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }))
    await waitFor(() => expect(screen.getByText('dashboard page')).toBeInTheDocument())
    expect(useAuthStore.getState().status).toBe('authenticated')
  })

  it('explains that Google sign-in is not available yet', async () => {
    renderRoute(<LoginPage />)
    await userEvent.click(screen.getByRole('button', { name: 'Continue with Google' }))
    expect(screen.getByRole('status')).toHaveTextContent('not available yet')
  })
})
