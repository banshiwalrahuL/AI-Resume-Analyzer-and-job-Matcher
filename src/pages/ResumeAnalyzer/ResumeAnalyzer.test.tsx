import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createSampleResumes } from '@/mocks/resumes'
import { ApiError } from '@/services/api/errors'
import { resumeService } from '@/services/resume.service'
import { renderRoute } from '@/test/renderWithProviders'
import type { Resume } from '@/types'
import ResumeAnalyzerPage from './index'

const user = userEvent.setup({ applyAccept: false })
const pdf = () => new File(['%PDF'], 'My_Resume.pdf', { type: 'application/pdf' })

describe('ResumeAnalyzerPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.spyOn(resumeService, 'list').mockResolvedValue(createSampleResumes())
  })

  it('lists existing resume versions with their status and links', async () => {
    renderRoute(<ResumeAnalyzerPage />)
    expect(await screen.findByText('Resume_v3.pdf')).toBeInTheDocument()
    expect(screen.getAllByText('Completed').length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'View results for Resume_v3.pdf' })).toHaveAttribute('href', '/resume-analyzer/sample-resume-3/results')
  })

  it('rejects unsupported files with a clear message', async () => {
    renderRoute(<ResumeAnalyzerPage />)
    await user.upload(screen.getByLabelText('Choose a resume file'), new File(['x'], 'notes.txt', { type: 'text/plain' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Only PDF and DOCX files are supported.')
    expect(screen.queryByRole('button', { name: 'Analyze resume' })).not.toBeInTheDocument()
  })

  it('previews a valid file and runs the analysis pipeline to completion', async () => {
    const upload = vi.spyOn(resumeService, 'upload').mockImplementation(async (_file, onProgress) => {
      onProgress?.(100)
      return { id: 'new-1', name: 'My_Resume.pdf', fileType: 'pdf', sizeBytes: 4, version: 4, uploadedAt: new Date().toISOString(), status: 'parsing' } satisfies Resume
    })
    vi.spyOn(resumeService, 'get').mockResolvedValue({ id: 'new-1', name: 'My_Resume.pdf', fileType: 'pdf', sizeBytes: 4, version: 4, uploadedAt: new Date().toISOString(), status: 'completed', overallScore: 80 })
    renderRoute(<ResumeAnalyzerPage />)
    await user.upload(screen.getByLabelText('Choose a resume file'), pdf())
    expect(await screen.findByText('My_Resume.pdf')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Analyze resume' }))
    expect(await screen.findByRole('link', { name: /^View results$/ })).toHaveAttribute('href', '/resume-analyzer/new-1/results')
    expect(upload).toHaveBeenCalledOnce()
  })

  it('shows the failed state with the real error when upload fails', async () => {
    vi.spyOn(resumeService, 'upload').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<ResumeAnalyzerPage />)
    await user.upload(screen.getByLabelText('Choose a resume file'), pdf())
    await user.click(await screen.findByRole('button', { name: 'Analyze resume' }))
    await waitFor(() => expect(screen.getByText(/backend is not connected/)).toBeInTheDocument())
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })

  it('shows an empty state when there are no resumes', async () => {
    vi.spyOn(resumeService, 'list').mockResolvedValue([])
    renderRoute(<ResumeAnalyzerPage />)
    expect(await screen.findByText('No resumes yet')).toBeInTheDocument()
  })

  it('shows an error state when resumes cannot be loaded', async () => {
    vi.spyOn(resumeService, 'list').mockRejectedValue(new ApiError({ statusCode: 500, message: 'Boom' }))
    renderRoute(<ResumeAnalyzerPage />)
    expect(await screen.findByText('Boom')).toBeInTheDocument()
  })
})
