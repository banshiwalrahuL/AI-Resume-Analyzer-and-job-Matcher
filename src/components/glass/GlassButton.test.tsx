import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GlassButton } from './GlassButton'

describe('GlassButton', () => {
  it('defaults to type="button" and fires onClick', async () => {
    const onClick = vi.fn()
    render(<GlassButton onClick={onClick}>Save</GlassButton>)
    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toHaveAttribute('type', 'button')
    await userEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('is disabled and marked busy while loading', async () => {
    const onClick = vi.fn()
    render(
      <GlassButton loading onClick={onClick}>
        Save
      </GlassButton>,
    )
    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })
})
