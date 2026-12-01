import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AnalysisProgress } from './AnalysisProgress'

describe('AnalysisProgress', () => {
  it('marks earlier steps done and announces the current step', () => {
    render(<AnalysisProgress status="extracting-skills" />)
    expect(screen.getByRole('status')).toHaveTextContent('Extracting skills')
    const steps = screen.getAllByRole('listitem')
    expect(steps[1]).toHaveTextContent('Parsing (done)')
    expect(steps[2]).toHaveTextContent('Extracting skills (in progress)')
    expect(steps[3]).toHaveTextContent('Analyzing (waiting)')
  })

  it('shows upload progress while uploading', () => {
    render(<AnalysisProgress status="uploading" uploadProgress={40} />)
    expect(screen.getByRole('progressbar', { name: 'Upload progress' })).toHaveAttribute('aria-valuenow', '40')
  })

  it('shows an error with retry when failed', async () => {
    const onRetry = vi.fn()
    render(<AnalysisProgress status="failed" errorMessage="Could not read the file." onRetry={onRetry} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Could not read the file.')
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalled()
  })

  it('marks every step done when completed', () => {
    render(<AnalysisProgress status="completed" />)
    expect(screen.getAllByText(/\(done\)/)).toHaveLength(5)
  })
})
