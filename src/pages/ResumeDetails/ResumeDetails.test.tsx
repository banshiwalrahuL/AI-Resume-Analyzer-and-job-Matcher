import { screen } from '@testing-library/react'
import { createSampleResumes } from '@/mocks/resumes'
import { resumeService } from '@/services/resume.service'
import { renderRoute } from '@/test/renderWithProviders'
import ResumeDetailsPage from './index'

describe('ResumeDetailsPage', () => {
  it('shows metadata, actions and all versions', async () => {
    const resumes = createSampleResumes()
    vi.spyOn(resumeService, 'get').mockResolvedValue(resumes[0]!)
    vi.spyOn(resumeService, 'list').mockResolvedValue(resumes)
    renderRoute(<ResumeDetailsPage />, { path: '/resume-analyzer/:resumeId', initialEntry: '/resume-analyzer/sample-resume-3' })
    expect(await screen.findByRole('heading', { level: 2, name: 'Resume_v3.pdf' })).toBeInTheDocument()
    expect(screen.getByText('82 / 100 (estimate)')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View analysis results/ })).toHaveAttribute('href', '/resume-analyzer/sample-resume-3/results')
    expect(await screen.findByText('Resume_v1.docx')).toBeInTheDocument()
  })
})
