import { createSampleAnalysis, createSampleResumes } from '@/mocks/resumes'
import type { AnalysisStatus, Resume, ResumeService } from '@/types'
import { ApiError } from '../api/errors'

/**
 * MOCK SERVICE. Same contract as `resumeApi`, backed by an in-memory list that resets on reload.
 * Uploaded files are never sent anywhere. Development builds only (see resume.service.ts).
 *
 * To see the failure state, upload a file whose name contains "fail".
 */
interface MockRecord {
  resume: Resume
  /** Set for uploads made in this session: the pipeline progresses with elapsed time. */
  startedAt?: number
  willFail?: boolean
}

// Created on first use so importing this module has no side effects.
let store: MockRecord[] | undefined
const getRecords = (): MockRecord[] => (store ??= createSampleResumes().map((resume): MockRecord => ({ resume })))
const delay = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

const PIPELINE: { until: number; status: AnalysisStatus }[] = [
  { until: 1500, status: 'parsing' },
  { until: 3000, status: 'extracting-skills' },
  { until: 4500, status: 'analyzing' },
]

function current({ resume, startedAt, willFail }: MockRecord): Resume {
  if (startedAt === undefined) return resume
  const elapsed = Date.now() - startedAt
  const stage = PIPELINE.find((s) => elapsed < s.until)
  if (stage) return { ...resume, status: stage.status }
  return willFail
    ? { ...resume, status: 'failed', failureReason: 'The file could not be read. Try exporting it again as a PDF.' }
    : { ...resume, status: 'completed', overallScore: 82 }
}

export const mockResumeService: ResumeService = {
  async list() {
    await delay(300)
    return getRecords().map(current).sort((a, b) => b.version - a.version)
  },
  async get(id) {
    await delay(150)
    const record = getRecords().find((r) => r.resume.id === id)
    if (!record) throw new ApiError({ statusCode: 404, message: 'Resume not found.' })
    return current(record)
  },
  async upload(file, onProgress) {
    for (let percent = 0; percent <= 100; percent += 20) {
      onProgress?.(percent)
      await delay(160)
    }
    const resume: Resume = {
      id: `mock-resume-${Date.now()}`,
      name: file.name,
      fileType: file.name.toLowerCase().endsWith('.pdf') ? 'pdf' : 'docx',
      sizeBytes: file.size,
      version: Math.max(0, ...getRecords().map((r) => r.resume.version)) + 1,
      uploadedAt: new Date().toISOString(),
      status: 'parsing',
    }
    getRecords().push({ resume, startedAt: Date.now(), willFail: file.name.toLowerCase().includes('fail') })
    return resume
  },
  async getAnalysis(id) {
    await delay(400)
    const record = getRecords().find((r) => r.resume.id === id)
    if (!record) throw new ApiError({ statusCode: 404, message: 'Resume not found.' })
    if (current(record).status !== 'completed') throw new ApiError({ statusCode: 409, message: 'Analysis is not ready yet.' })
    return createSampleAnalysis(id)
  },
}
