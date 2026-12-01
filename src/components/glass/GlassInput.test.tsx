import { render, screen } from '@testing-library/react'
import { GlassInput } from './GlassInput'

describe('GlassInput', () => {
  it('associates the label with the input', () => {
    render(<GlassInput label="Email" />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('exposes the error to assistive tech', () => {
    render(<GlassInput label="Email" error="Enter a valid email" hint="Hint text" />)
    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Enter a valid email')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email')
  })

  it('shows the hint when there is no error', () => {
    render(<GlassInput label="Email" hint="Hint text" />)
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Hint text')
  })
})
