import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { GlassMenu } from './GlassMenu'

function setup(onSelect = vi.fn()) {
  render(
    <MemoryRouter>
      <GlassMenu
        triggerLabel="Account menu"
        menuLabel="Account menu"
        trigger="Open"
        items={[
          { label: 'Profile', to: '/profile' },
          { label: 'Log out', onSelect },
        ]}
      />
    </MemoryRouter>,
  )
  return onSelect
}

describe('GlassMenu', () => {
  it('opens, focuses the first item and moves with arrow keys', async () => {
    setup()
    const trigger = screen.getByRole('button', { name: 'Account menu' })
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('menuitem', { name: 'Profile' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Log out' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Profile' })).toHaveFocus()
  })

  it('closes on Escape and returns focus to the trigger', async () => {
    setup()
    const trigger = screen.getByRole('button', { name: 'Account menu' })
    await userEvent.click(trigger)
    await userEvent.keyboard('{Escape}')
    expect(trigger).toHaveFocus()
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('runs the selected action and closes', async () => {
    const onSelect = setup()
    await userEvent.click(screen.getByRole('button', { name: 'Account menu' }))
    await userEvent.click(screen.getByRole('menuitem', { name: 'Log out' }))
    expect(onSelect).toHaveBeenCalledOnce()
    expect(screen.getByRole('button', { name: 'Account menu' })).toHaveAttribute('aria-expanded', 'false')
  })
})
