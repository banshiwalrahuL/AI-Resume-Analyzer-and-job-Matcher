import { createSampleProfile } from '@/mocks/profile'
import { formValuesToRequest, profileToFormValues } from './profile'

describe('profile mapping', () => {
  it('turns API data into string form values', () => {
    const values = profileToFormValues(createSampleProfile())
    expect(values.education[0]?.startYear).toBe('2024')
    expect(values.salaryMin).toBe('')
    expect(values.preferredLocation).toBe('')
    expect(values.currency).toBe('INR')
  })

  it('omits empty optional fields in the request', () => {
    const request = formValuesToRequest(profileToFormValues(createSampleProfile()))
    expect(request.preferredLocation).toBeUndefined()
    expect(request.salaryExpectation).toBeUndefined()
    expect(request.education?.[0]).toMatchObject({ startYear: 2024, endYear: 2026 })
  })

  it('converts salary and trims text', () => {
    const values = { ...profileToFormValues(createSampleProfile()), fullName: '  Asha Rao ', salaryMin: '600000', salaryMax: '900000', currency: 'USD' as const }
    const request = formValuesToRequest(values)
    expect(request.fullName).toBe('Asha Rao')
    expect(request.salaryExpectation).toEqual({ min: 600000, max: 900000, currency: 'USD' })
  })
})
