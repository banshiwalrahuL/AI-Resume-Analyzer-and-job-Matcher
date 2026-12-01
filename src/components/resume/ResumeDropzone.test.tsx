import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ResumeDropzone } from './ResumeDropzone'

describe('ResumeDropzone', () => {
  it('passes a chosen file to the handler', async () => {
    const onFileSelected = vi.fn()
    render(<ResumeDropzone onFileSelected={onFileSelected} />)
    const file = new File(['x'], 'cv.pdf', { type: 'application/pdf' })
    await userEvent.upload(screen.getByLabelText('Choose a resume file'), file)
    expect(onFileSelected).toHaveBeenCalledWith(file)
  })

  it('accepts a dropped file', () => {
    const onFileSelected = vi.fn()
    render(<ResumeDropzone onFileSelected={onFileSelected} />)
    const file = new File(['x'], 'cv.pdf', { type: 'application/pdf' })
    const zone = screen.getByText('Drag and drop your resume').closest('div')!.parentElement!
    zone.dispatchEvent(Object.assign(new Event('drop', { bubbles: true, cancelable: true }), { dataTransfer: { files: [file] } }))
    expect(onFileSelected).toHaveBeenCalledWith(file)
  })

  it('shows validation errors accessibly and offers a browse button', () => {
    render(<ResumeDropzone onFileSelected={() => {}} error="File is larger than 5 MB." />)
    expect(screen.getByRole('alert')).toHaveTextContent('larger than 5 MB')
    expect(screen.getByRole('button', { name: 'Browse files' })).toBeEnabled()
  })

  it('disables browsing while disabled', () => {
    render(<ResumeDropzone onFileSelected={() => {}} disabled />)
    expect(screen.getByRole('button', { name: 'Browse files' })).toBeDisabled()
  })
})
