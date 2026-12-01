import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { MobileNavDrawer } from './MobileNavDrawer'

describe('MobileNavDrawer', () => {
  it('renders the app navigation as a modal dialog and closes on Escape', async () => {
    const onClose = vi.fn()
    render(
      <MemoryRouter>
        <MobileNavDrawer open onClose={onClose} />
      </MemoryRouter>,
    )
    const dialog = await screen.findByRole('dialog', { name: 'Navigation menu' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Career Recommendations' })).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalled()
  })

  it('renders nothing when closed', async () => {
    render(
      <MemoryRouter>
        <MobileNavDrawer open={false} onClose={() => {}} />
      </MemoryRouter>,
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })
})
