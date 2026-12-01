import { MAX_RESUME_BYTES, validateResumeFile } from './resume'

const file = (name: string, type: string, size = 1000) => new File([new Uint8Array(size)], name, { type })

describe('validateResumeFile', () => {
  it('accepts PDF and DOCX files', () => {
    expect(validateResumeFile(file('cv.pdf', 'application/pdf'))).toBeNull()
    expect(validateResumeFile(file('cv.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'))).toBeNull()
  })

  it('rejects other file types', () => {
    expect(validateResumeFile(file('cv.txt', 'text/plain'))).toBe('Only PDF and DOCX files are supported.')
    expect(validateResumeFile(file('cv.exe.pdf', 'application/x-msdownload'))).toBe('Only PDF and DOCX files are supported.')
  })

  it('rejects empty and oversized files', () => {
    expect(validateResumeFile(file('cv.pdf', 'application/pdf', 0))).toBe('This file is empty.')
    expect(validateResumeFile(file('cv.pdf', 'application/pdf', MAX_RESUME_BYTES + 1))).toBe('File is larger than 5 MB.')
  })
})
