import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createSampleSkillGapItems, sampleRoles } from '@/mocks/skillGap'
import { ApiError } from '@/services/api/errors'
import { skillGapService } from '@/services/skillGap.service'
import { renderRoute } from '@/test/renderWithProviders'
import type { SkillGapReport } from '@/types'
import SkillGapPage from './index'

const report = (role = sampleRoles[0]!): SkillGapReport => {
  const items = createSampleSkillGapItems(role)
  return {
    targetRole: role,
    availableRoles: sampleRoles,
    items,
    roadmap: items.filter((i) => i.status !== 'matching').map((i) => ({ id: i.name, title: `Learn ${i.name}`, skills: [i.name], estimatedWeeks: i.estimatedWeeks })),
    generatedAt: new Date().toISOString(),
  }
}

describe('SkillGapPage', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('shows matching, partial and missing skills with priority and duration', async () => {
    vi.spyOn(skillGapService, 'getReport').mockResolvedValue(report())
    renderRoute(<SkillGapPage />)
    const matching = await screen.findByRole('region', { name: /Matching skills/ })
    expect(within(matching).getByText('React')).toBeInTheDocument()
    const partial = screen.getByRole('region', { name: /Partially matching/ })
    expect(within(partial).getByText('Testing')).toBeInTheDocument()
    expect(within(partial).getAllByText('High priority').length).toBeGreaterThan(0)
    const missing = screen.getByRole('region', { name: /Missing skills/ })
    expect(within(missing).getByText('Design Systems')).toBeInTheDocument()
    expect(within(missing).getByText('About 5 weeks to learn')).toBeInTheDocument()
    expect(within(missing).getAllByRole('link', { name: /Sample course/ })[0]).toHaveAttribute('target', '_blank')
  })

  it('shows readiness and a learning roadmap', async () => {
    vi.spyOn(skillGapService, 'getReport').mockResolvedValue(report())
    renderRoute(<SkillGapPage />)
    expect(await screen.findByRole('img', { name: /Readiness for Frontend Developer/ })).toBeInTheDocument()
    const roadmap = screen.getByRole('region', { name: 'Learning roadmap' })
    expect(within(roadmap).getByText('Learn Testing')).toBeInTheDocument()
  })

  it('saves progress through the service and updates the UI optimistically', async () => {
    vi.spyOn(skillGapService, 'getReport').mockResolvedValue(report())
    const update = vi.spyOn(skillGapService, 'updateProgress').mockResolvedValue()
    renderRoute(<SkillGapPage />)
    const missing = await screen.findByRole('region', { name: /Missing skills/ })
    const group = within(missing).getByRole('group', { name: 'Learning progress for Design Systems' })
    await userEvent.click(within(group).getByLabelText('75%'))
    await waitFor(() => expect(update.mock.calls[0]?.slice(0, 3)).toEqual(['Frontend Developer', 'Design Systems', 75]))
    expect(within(missing).getByRole('progressbar', { name: 'Design Systems learning progress' })).toHaveAttribute('aria-valuenow', '75')
  })

  it('requests a different target role', async () => {
    const get = vi.spyOn(skillGapService, 'getReport').mockImplementation(async (role) => report(role))
    renderRoute(<SkillGapPage />)
    await userEvent.click(await screen.findByRole('combobox', { name: /Target role/ }))
    await userEvent.click(screen.getByRole('option', { name: 'QA Automation Engineer' }))
    await waitFor(() => expect(get).toHaveBeenLastCalledWith('QA Automation Engineer'))
    expect(await screen.findByText(/Readiness for/)).toBeInTheDocument()
  })

  it('shows an honest error with retry', async () => {
    vi.spyOn(skillGapService, 'getReport').mockRejectedValue(new ApiError({ statusCode: 0, message: 'network' }))
    renderRoute(<SkillGapPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is not connected')
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })
})
