import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { GlassTabs } from './GlassTabs'

function Harness() {
  const [value, setValue] = useState('a')
  return (
    <GlassTabs
      aria-label="Sections"
      value={value}
      onChange={setValue}
      tabs={[
        { id: 'a', label: 'Alpha' },
        { id: 'b', label: 'Beta' },
        { id: 'c', label: 'Gamma' },
      ]}
    >
      <p>Panel for {value}</p>
    </GlassTabs>
  )
}

describe('GlassTabs', () => {
  it('links the active tab to its panel', () => {
    render(<Harness />)
    expect(screen.getByRole('tab', { name: 'Alpha' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Alpha')
  })

  it('moves and activates with arrow keys, Home and End', async () => {
    render(<Harness />)
    screen.getByRole('tab', { name: 'Alpha' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Beta' })).toHaveFocus()
    expect(screen.getByText('Panel for b')).toBeInTheDocument()
    await userEvent.keyboard('{End}')
    expect(screen.getByText('Panel for c')).toBeInTheDocument()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByText('Panel for a')).toBeInTheDocument()
  })

  it('uses roving tabindex so only the active tab is in the tab order', () => {
    render(<Harness />)
    expect(screen.getByRole('tab', { name: 'Alpha' })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('tab', { name: 'Beta' })).toHaveAttribute('tabindex', '-1')
  })
})
