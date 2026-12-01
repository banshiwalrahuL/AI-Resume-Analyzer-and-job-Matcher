import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GlassSwitch } from './GlassSwitch'

describe('GlassSwitch', () => {
  it('exposes switch semantics with a name and description', () => {
    render(<GlassSwitch label="Notifications" description="Email me updates" checked onCheckedChange={() => {}} />)
    const control = screen.getByRole('switch', { name: 'Notifications' })
    expect(control).toBeChecked()
    expect(control).toHaveAccessibleDescription('Email me updates')
  })

  it('toggles with click and keyboard', async () => {
    const onChange = vi.fn()
    render(<GlassSwitch label="Notifications" checked={false} onCheckedChange={onChange} />)
    const control = screen.getByRole('switch')
    await userEvent.click(control)
    expect(onChange).toHaveBeenLastCalledWith(true)
    control.focus()
    await userEvent.keyboard(' ')
    expect(onChange).toHaveBeenCalledTimes(2)
  })

  it('does nothing when disabled', async () => {
    const onChange = vi.fn()
    render(<GlassSwitch label="Notifications" checked={false} disabled onCheckedChange={onChange} />)
    await userEvent.click(screen.getByRole('switch'))
    expect(onChange).not.toHaveBeenCalled()
  })
})
