import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { useAuthStore } from '@/store/auth.store'
import { ProtectedRoute } from './ProtectedRoute'

function renderAt(path: string) {
  const router = createMemoryRouter(
    [
      { path: '/login', element: <p>login page</p> },
      { Component: ProtectedRoute, children: [{ path: '/dashboard', element: <p>secret</p> }] },
    ],
    { initialEntries: [path] },
  )
  render(<RouterProvider router={router} />)
}

describe('ProtectedRoute', () => {
  beforeEach(() => useAuthStore.getState().clearSession())

  it('redirects unauthenticated visitors to the login page', () => {
    renderAt('/dashboard')
    expect(screen.getByText('login page')).toBeInTheDocument()
    expect(screen.queryByText('secret')).not.toBeInTheDocument()
  })

  it('renders the protected page for an authenticated session', () => {
    useAuthStore.getState().setSession({ user: { id: '1', fullName: 'Test', email: 't@e.st' }, accessToken: 'x' })
    renderAt('/dashboard')
    expect(screen.getByText('secret')).toBeInTheDocument()
  })
})
