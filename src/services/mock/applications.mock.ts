import { createSampleApplications } from '@/mocks/applications'
import type { ApplicationsService, JobApplication } from '@/types'
import { ApiError } from '../api/errors'

/** MOCK SERVICE. Same contract as `applicationsApi`, in memory until reload. Development builds only. */
let store: JobApplication[] | undefined
const getStore = () => (store ??= createSampleApplications())
const delay = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))
const find = (id: string) => {
  const app = getStore().find((a) => a.id === id)
  if (!app) throw new ApiError({ statusCode: 404, message: 'Application not found.' })
  return app
}

export const mockApplicationsService: ApplicationsService = {
  async list() {
    await delay(300)
    return getStore().map((a) => ({ ...a }))
  },
  async create(body) {
    await delay(250)
    const app: JobApplication = { ...body, id: `mock-app-${Date.now()}`, history: [{ status: body.status, at: new Date().toISOString() }] }
    getStore().push(app)
    return { ...app }
  },
  async update(id, body) {
    await delay(200)
    const app = find(id)
    if (body.status && body.status !== app.status) app.history = [...app.history, { status: body.status, at: new Date().toISOString() }]
    Object.assign(app, body)
    return { ...app }
  },
  async remove(id) {
    await delay(200)
    find(id)
    store = getStore().filter((a) => a.id !== id)
  },
}
