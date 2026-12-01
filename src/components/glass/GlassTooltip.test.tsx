import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GlassTooltip } from './GlassTooltip'

describe('GlassTooltip', () => {
  it('links the tooltip to its trigger and opens on focus', async () => {
    render(
      <GlassTooltip content="Helpful tip">
        <button>Trigger</button>
      </GlassTooltip>,
    )
    const trigger = screen.getByRole('button', { name: 'Trigger' })
    expect(trigger).toHaveAccessibleDescription('Helpful tip')
    const tip = screen.getByRole('tooltip', { hidden: true })
    expect(tip).toHaveAttribute('data-open', 'false')
    await userEvent.tab()
    expect(tip).toHaveAttribute('data-open', 'true')
    await userEvent.keyboard('{Escape}')
    expect(tip).toHaveAttribute('data-open', 'false')
  })
})
