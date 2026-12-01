import { createSampleProfile } from '@/mocks/profile'
import { profileToFormValues } from '@/utils/profile'
import { profileSchema, validateAvatarFile } from './profile'

const valid = () => profileToFormValues(createSampleProfile())

describe('profileSchema', () => {
  it('accepts the sample profile', () => {
    expect(profileSchema.safeParse(valid()).success).toBe(true)
  })

  it('requires both salary bounds or neither, and max >= min', () => {
    expect(profileSchema.safeParse({ ...valid(), salaryMin: '500000' }).success).toBe(false)
    expect(profileSchema.safeParse({ ...valid(), salaryMin: '900000', salaryMax: '500000' }).success).toBe(false)
    expect(profileSchema.safeParse({ ...valid(), salaryMin: '500000', salaryMax: '900000' }).success).toBe(true)
  })

  it('validates education years', () => {
    const base = valid()
    const bad = { ...base, education: [{ ...base.education[0]!, startYear: '24' }] }
    expect(profileSchema.safeParse(bad).success).toBe(false)
    const reversed = { ...base, education: [{ ...base.education[0]!, startYear: '2026', endYear: '2024' }] }
    expect(profileSchema.safeParse(reversed).success).toBe(false)
  })

  it('rejects experience that ends before it starts', () => {
    const base = valid()
    const bad = { ...base, experience: [{ ...base.experience[0]!, startDate: '2025-06', endDate: '2025-01' }] }
    expect(profileSchema.safeParse(bad).success).toBe(false)
  })
})

describe('validateAvatarFile', () => {
  it('accepts small images and rejects other types and large files', () => {
    expect(validateAvatarFile(new File(['x'], 'a.png', { type: 'image/png' }))).toBeNull()
    expect(validateAvatarFile(new File(['x'], 'a.gif', { type: 'image/gif' }))).toBe('Use a PNG, JPEG or WebP image.')
    expect(validateAvatarFile(new File([new Uint8Array(3 * 1024 * 1024)], 'a.png', { type: 'image/png' }))).toBe('Image is larger than 2 MB.')
  })
})
