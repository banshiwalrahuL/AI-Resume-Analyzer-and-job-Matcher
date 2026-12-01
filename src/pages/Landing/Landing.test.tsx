import { screen } from '@testing-library/react'
import { renderRoute } from '@/test/renderWithProviders'
import LandingPage from './index'

describe('LandingPage', () => {
  it('renders the hero copy and calls to action', () => {
    renderRoute(<LandingPage />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Your Career Deserves More Than Just a Resume.' }),
    ).toBeInTheDocument()
    const analyzeLinks = screen.getAllByRole('link', { name: /Analyze My Resume/ })
    expect(analyzeLinks.length).toBeGreaterThan(0)
    analyzeLinks.forEach((link) => expect(link).toHaveAttribute('href', '/register'))
    expect(screen.getByRole('link', { name: 'Explore Features' })).toHaveAttribute('href', '/#features')
  })

  it('labels the product preview as sample data', () => {
    renderRoute(<LandingPage />)
    expect(screen.getByText('Illustrative preview with sample data')).toBeInTheDocument()
  })

  it('renders every required section', () => {
    renderRoute(<LandingPage />)
    for (const name of [/Your whole job search/, /Everything between your resume/, /From upload to offer/, /Built to be useful/]) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    }
  })
})
