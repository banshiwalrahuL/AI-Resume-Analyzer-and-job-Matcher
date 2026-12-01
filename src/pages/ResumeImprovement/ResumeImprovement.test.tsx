import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createSampleResumeContent } from '@/mocks/improvement'
import { createSampleResumes } from '@/mocks/resumes'
import { ApiError } from '@/services/api/errors'
import { improvementService } from '@/services/improvement.service'
import { resumeService } from '@/services/resume.service'
import { renderRoute } from '@/test/renderWithProviders'
import type { ImprovementRequest } from '@/types'
import ResumeImprovementPage from './index'

let calls = 0
const suggestion = ({ kind, originalText }: ImprovementRequest) => [
  { id: `s-${++calls}`, kind, originalText, suggestedText: `Improved: ${originalText} [add result]`, rationale: 'Because.' },
]

function setup() {
  vi.spyOn(resumeService, 'list').mockResolvedValue(createSampleResumes())
  vi.spyOn(improvementService, 'getContent').mockResolvedValue(createSampleResumeContent('sample-resume-3'))
  return vi.spyOn(improvementService, 'suggest').mockImplementation(async (r) => suggestion(r))
}

describe('ResumeImprovementPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('shows original text, the no-invention notice, and suggestions side by side', async () => {
    const suggest = setup()
    renderRoute(<ResumeImprovementPage />)
    expect(await screen.findByText(/Developer with experience building web apps/)).toBeInTheDocument()
    expect(screen.getByText(/never add experience, achievements or qualifications/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Generate suggestions' }))
    expect(await screen.findByRole('article', { name: 'AI suggestion' })).toHaveTextContent('Improved: Developer with experience')
    expect(suggest.mock.calls[0]?.[0]).toMatchObject({ kind: 'summary', resumeId: 'sample-resume-3' })
  })

  it('applies text only when the user accepts, and can reject it again', async () => {
    setup()
    renderRoute(<ResumeImprovementPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Generate suggestions' }))
    await screen.findByRole('article', { name: 'AI suggestion' })
    expect(screen.queryByText('Your accepted version')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Accept' }))
    expect(screen.getByText('Your accepted version')).toBeInTheDocument()
    expect(screen.getByText('Accepted')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Reject' }))
    expect(screen.queryByText('Your accepted version')).not.toBeInTheDocument()
    expect(screen.getByText('Rejected')).toBeInTheDocument()
  })

  it('lets the user edit a suggestion before accepting', async () => {
    setup()
    renderRoute(<ResumeImprovementPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Generate suggestions' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Edit' }))
    const box = screen.getByLabelText('Edit suggestion')
    await userEvent.clear(box)
    await userEvent.type(box, 'My own wording.')
    await userEvent.click(screen.getByRole('button', { name: 'Save edit' }))
    await userEvent.click(screen.getByRole('button', { name: 'Accept' }))
    expect(screen.getAllByText('My own wording.').length).toBeGreaterThan(0)
  })

  it('copies suggestion text and announces it', async () => {
    setup()
    const user = userEvent.setup()
    renderRoute(<ResumeImprovementPage />)
    await user.click(await screen.findByRole('button', { name: 'Generate suggestions' }))
    await screen.findByRole('article', { name: 'AI suggestion' })
    await user.click(screen.getByRole('button', { name: 'Copy' }))
    expect(await screen.findByText('Copied to clipboard')).toBeInTheDocument()
    expect(await navigator.clipboard.readText()).toContain('Improved: Developer with experience')
  })

  it('regenerates by calling the service again and replacing the suggestion', async () => {
    const suggest = setup()
    renderRoute(<ResumeImprovementPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Generate suggestions' }))
    await screen.findByRole('article', { name: 'AI suggestion' })
    await userEvent.click(screen.getByRole('button', { name: 'Regenerate' }))
    await waitFor(() => expect(suggest).toHaveBeenCalledTimes(2))
    expect(screen.getAllByRole('article', { name: 'AI suggestion' })).toHaveLength(1)
  })

  it('works on the experience tab for a chosen bullet', async () => {
    const suggest = setup()
    renderRoute(<ResumeImprovementPage />)
    await userEvent.click(await screen.findByRole('tab', { name: 'Experience' }))
    await userEvent.click(await screen.findByLabelText(/responsible for fixing bugs/i))
    await userEvent.click(screen.getByRole('button', { name: 'Generate suggestions' }))
    await waitFor(() => expect(suggest.mock.calls[0]?.[0]).toMatchObject({ kind: 'experience-bullet', originalText: 'responsible for fixing bugs reported by the QA team.' }))
  })

  it('requires a target role for the Role fit tab', async () => {
    setup()
    renderRoute(<ResumeImprovementPage />)
    await userEvent.click(await screen.findByRole('tab', { name: 'Role fit' }))
    expect(await screen.findByRole('button', { name: 'Generate suggestions' })).toBeDisabled()
    await userEvent.type(screen.getByLabelText('Target role (optional)'), 'Frontend Developer')
    expect(screen.getByRole('button', { name: 'Generate suggestions' })).toBeEnabled()
  })

  it('shows an error with retry when generation fails', async () => {
    setup()
    vi.spyOn(improvementService, 'suggest').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<ResumeImprovementPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Generate suggestions' }))
    expect(await screen.findByText('Could not generate suggestions')).toBeInTheDocument()
  })

  it('points users to the analyzer when no resume is analyzed', async () => {
    vi.spyOn(resumeService, 'list').mockResolvedValue([])
    renderRoute(<ResumeImprovementPage />)
    expect(await screen.findByText('No analyzed resume yet')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Go to Resume Analyzer' })).toHaveAttribute('href', '/resume-analyzer')
  })
})
