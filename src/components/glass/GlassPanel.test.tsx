import { render, screen } from '@testing-library/react'
import { GlassPanel } from './GlassPanel'

describe('GlassPanel', () => {
  it('applies the tier class and renders the requested element', () => {
    render(
      <GlassPanel variant="floating" as="section" aria-label="Panel">
        content
      </GlassPanel>,
    )
    const panel = screen.getByRole('region', { name: 'Panel' })
    expect(panel).toHaveClass('glass', 'glass--floating')
  })
})
