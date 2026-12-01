import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createSampleApplications } from '@/mocks/applications'
import { ApiError } from '@/services/api/errors'
import { applicationsService } from '@/services/applications.service'
import { renderRoute } from '@/test/renderWithProviders'
import ApplicationTrackerPage from './index'

function setup() {
  vi.spyOn(applicationsService, 'list').mockResolvedValue(createSampleApplications())
  const update = vi.spyOn(applicationsService, 'update').mockImplementation(async (id, body) => ({ ...createSampleApplications().find((a) => a.id === id)!, ...body }))
  const create = vi.spyOn(applicationsService, 'create').mockImplementation(async (body) => ({ ...body, id: 'new', history: [] }))
  const remove = vi.spyOn(applicationsService, 'remove').mockResolvedValue()
  return { update, create, remove }
}

const column = (name: string) => screen.getByRole('region', { name: new RegExp(name) })

describe('ApplicationTrackerPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('shows all six statuses with counts', async () => {
    setup()
    renderRoute(<ApplicationTrackerPage />)
    await screen.findByText('Frontend Developer')
    for (const name of ['Saved', 'Applied', 'Shortlisted', 'Interview Scheduled', 'Rejected', 'Selected']) {
      expect(screen.getByRole('heading', { level: 2, name: new RegExp(`^${name}`) })).toBeInTheDocument()
    }
    expect(within(column('Saved')).getAllByRole('article')).toHaveLength(2)
    expect(within(column('Selected')).getByText('Data Analyst')).toBeInTheDocument()
  })

  it('moves an application with the keyboard-accessible Move menu', async () => {
    const { update } = setup()
    renderRoute(<ApplicationTrackerPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Move Frontend Developer to another status' }))
    await userEvent.click(screen.getByRole('menuitem', { name: 'Shortlisted' }))
    await waitFor(() => expect(update.mock.calls[0]?.slice(0, 2)).toEqual(['app-3', { status: 'shortlisted' }]))
    expect(screen.getByRole('status')).toHaveTextContent('Frontend Developer moved to Shortlisted')
  })

  it('moves an application by dragging it to another column', async () => {
    const { update } = setup()
    renderRoute(<ApplicationTrackerPage />)
    const card = (await screen.findByRole('article', { name: 'Frontend Developer at Sample Company A' }))
    const dataTransfer = { setData: vi.fn(), effectAllowed: '' }
    fireEvent.dragStart(card, { dataTransfer })
    fireEvent.dragOver(column('Interview Scheduled'), { dataTransfer })
    fireEvent.drop(column('Interview Scheduled'), { dataTransfer })
    await waitFor(() => expect(update.mock.calls[0]?.slice(0, 2)).toEqual(['app-3', { status: 'interview' }]))
  })

  it('adds an application', async () => {
    const { create } = setup()
    renderRoute(<ApplicationTrackerPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Add application' }))
    const dialog = await screen.findByRole('dialog', { name: 'Add application' })
    await userEvent.type(within(dialog).getByLabelText(/^Job title/), 'DevOps Engineer')
    await userEvent.type(within(dialog).getByLabelText(/^Company/), 'Sample Company Z')
    await userEvent.type(within(dialog).getByLabelText('Notes'), 'Referred by a friend')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Add application' }))
    await waitFor(() => expect(create.mock.calls[0]?.[0]).toMatchObject({ jobTitle: 'DevOps Engineer', company: 'Sample Company Z', status: 'saved', notes: 'Referred by a friend' }))
  })

  it('validates required fields in the dialog', async () => {
    const { create } = setup()
    renderRoute(<ApplicationTrackerPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Add application' }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Add application' }))
    expect(await within(dialog).findByText('Job title is required')).toBeInTheDocument()
    expect(create).not.toHaveBeenCalled()
  })

  it('edits an application and shows its history', async () => {
    const { update } = setup()
    renderRoute(<ApplicationTrackerPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Edit Product Engineer at Sample Company H' }))
    const dialog = await screen.findByRole('dialog', { name: 'Edit application' })
    const history = within(dialog).getByRole('region', { name: 'History' })
    expect(within(history).getAllByRole('listitem').map((li) => li.querySelector('span')?.textContent)).toEqual(['Interview Scheduled', 'Shortlisted', 'Applied'])
    const notes = within(dialog).getByLabelText('Notes')
    await userEvent.clear(notes)
    await userEvent.type(notes, 'Updated notes')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save changes' }))
    await waitFor(() => expect(update.mock.calls[0]?.[0]).toBe('app-6'))
    expect(update.mock.calls[0]?.[1]).toMatchObject({ notes: 'Updated notes', status: 'interview' })
  })

  it('asks for confirmation before deleting', async () => {
    const { remove } = setup()
    renderRoute(<ApplicationTrackerPage />)
    await userEvent.click(await screen.findByRole('button', { name: 'Edit Backend Developer at Sample Company E' }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Delete' }))
    expect(remove).not.toHaveBeenCalled()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Yes, delete' }))
    await waitFor(() => expect(remove.mock.calls[0]?.[0]).toBe('app-2'))
  })

  it('shows analytics', async () => {
    setup()
    renderRoute(<ApplicationTrackerPage />)
    expect(await screen.findByRole('heading', { name: 'Analytics' })).toBeInTheDocument()
    expect(screen.getByText('Response rate').closest('div')).toHaveTextContent('67%')
    expect(screen.getByRole('region', { name: 'Applications per week' })).toBeInTheDocument()
  })

  it('shows an empty state and an error state', async () => {
    vi.spyOn(applicationsService, 'list').mockResolvedValueOnce([])
    const { unmount } = renderRoute(<ApplicationTrackerPage />)
    expect(await screen.findByText('No applications yet')).toBeInTheDocument()
    unmount()
    vi.spyOn(applicationsService, 'list').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<ApplicationTrackerPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is not connected')
  })
})
