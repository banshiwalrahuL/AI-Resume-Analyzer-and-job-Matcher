import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createSampleProfile } from '@/mocks/profile'
import { ApiError } from '@/services/api/errors'
import { profileService } from '@/services/profile.service'
import { renderRoute } from '@/test/renderWithProviders'
import ProfilePage from './index'

const user = userEvent.setup({ applyAccept: false })

function setup() {
  vi.spyOn(profileService, 'getProfile').mockResolvedValue(createSampleProfile())
  const update = vi.spyOn(profileService, 'updateProfile').mockImplementation(async (body) => ({ ...createSampleProfile(), ...body, completionPercent: 75 }))
  const upload = vi.spyOn(profileService, 'uploadAvatar').mockResolvedValue({ avatarUrl: 'https://example.com/me.png' })
  return { update, upload }
}

describe('ProfilePage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('loads the profile into the form and shows completion', async () => {
    setup()
    renderRoute(<ProfilePage />)
    expect(await screen.findByLabelText(/Full name/)).toHaveValue('Preview User')
    expect(screen.getByLabelText('Email')).toHaveAttribute('readonly')
    expect(screen.getByRole('progressbar', { name: 'Profile completion' })).toHaveAttribute('aria-valuenow', '63')
    expect(screen.getByRole('button', { name: 'Remove skill React' })).toBeInTheDocument()
    expect(screen.getByLabelText('Remote')).toBeChecked()
    expect(screen.getByLabelText('On-site')).not.toBeChecked()
  })

  it('keeps Save disabled until something changes, then saves converted values', async () => {
    const { update } = setup()
    renderRoute(<ProfilePage />)
    const save = await screen.findByRole('button', { name: 'Save profile' })
    expect(save).toBeDisabled()
    await user.type(screen.getByLabelText('Preferred location'), 'Bengaluru')
    await user.type(screen.getByLabelText('Minimum'), '600000')
    await user.type(screen.getByLabelText('Maximum'), '900000')
    await user.click(screen.getByLabelText('On-site'))
    expect(screen.getByText('You have unsaved changes.')).toBeInTheDocument()
    await user.click(save)
    await waitFor(() => expect(update).toHaveBeenCalled())
    expect(update.mock.calls[0]?.[0]).toMatchObject({
      preferredLocation: 'Bengaluru',
      salaryExpectation: { min: 600000, max: 900000, currency: 'INR' },
      workPreferences: ['remote', 'hybrid', 'onsite'],
    })
    expect(await screen.findByText('Profile saved.')).toBeInTheDocument()
  })

  it('validates salary and does not save invalid data', async () => {
    const { update } = setup()
    renderRoute(<ProfilePage />)
    await user.type(await screen.findByLabelText('Minimum'), '600000')
    await user.click(screen.getByRole('button', { name: 'Save profile' }))
    expect(await screen.findByText(/Enter both a minimum and a maximum/)).toBeInTheDocument()
    expect(update).not.toHaveBeenCalled()
  })

  it('adds and removes education entries', async () => {
    setup()
    renderRoute(<ProfilePage />)
    await user.click(await screen.findByRole('button', { name: 'Add education' }))
    expect(screen.getAllByLabelText(/Institution/)).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Remove education entry 2' }))
    expect(screen.getAllByLabelText(/Institution/)).toHaveLength(1)
  })

  it('adds skills and interests with the tag inputs', async () => {
    setup()
    renderRoute(<ProfilePage />)
    await user.type(await screen.findByLabelText('Career interests'), 'Frontend Developer{Enter}')
    expect(screen.getByRole('button', { name: 'Remove interest Frontend Developer' })).toBeInTheDocument()
  })

  it('discards unsaved changes', async () => {
    setup()
    renderRoute(<ProfilePage />)
    await user.type(await screen.findByLabelText('Preferred location'), 'Pune')
    await user.click(screen.getByRole('button', { name: 'Discard' }))
    expect(screen.getByLabelText('Preferred location')).toHaveValue('')
  })

  it('rejects invalid photos and uploads valid ones', async () => {
    const { upload } = setup()
    const { container } = renderRoute(<ProfilePage />)
    const input = await screen.findByLabelText('Choose a profile photo')
    await user.upload(input, new File(['x'], 'a.gif', { type: 'image/gif' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Use a PNG, JPEG or WebP image.')
    expect(upload).not.toHaveBeenCalled()
    await user.upload(input, new File(['x'], 'me.png', { type: 'image/png' }))
    await waitFor(() => expect(container.querySelector('img')).toHaveAttribute('src', 'https://example.com/me.png'))
  })

  it('shows a save error from the server', async () => {
    const { update } = setup()
    update.mockRejectedValue(new ApiError({ statusCode: 500, message: 'Server exploded' }))
    renderRoute(<ProfilePage />)
    await user.type(await screen.findByLabelText('Preferred location'), 'Pune')
    await user.click(screen.getByRole('button', { name: 'Save profile' }))
    expect(await screen.findByText(/Server exploded/)).toBeInTheDocument()
  })

  it('shows an error state when the profile cannot be loaded', async () => {
    vi.spyOn(profileService, 'getProfile').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<ProfilePage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is not connected')
  })
})
