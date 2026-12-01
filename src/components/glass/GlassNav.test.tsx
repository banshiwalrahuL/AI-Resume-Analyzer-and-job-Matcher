import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { GlassNav } from './GlassNav'

describe('GlassNav', () => {
  it('marks the current route with aria-current', () => {
    render(
      <MemoryRouter initialEntries={['/b']}>
        <GlassNav
          aria-label="Main"
          items={[
            { to: '/a', label: 'Alpha' },
            { to: '/b', label: 'Beta' },
          ]}
        />
      </MemoryRouter>,
    )
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Beta' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Alpha' })).not.toHaveAttribute('aria-current')
  })
})
