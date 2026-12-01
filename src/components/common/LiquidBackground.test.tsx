import { render } from '@testing-library/react'
import { LiquidBackground } from './LiquidBackground'

describe('LiquidBackground', () => {
  it('is hidden from assistive tech and provides responsive sources', () => {
    const { container } = render(<LiquidBackground />)
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('source')).toHaveLength(2)
    expect(container.querySelector('img')).toHaveAttribute('alt', '')
  })
})
