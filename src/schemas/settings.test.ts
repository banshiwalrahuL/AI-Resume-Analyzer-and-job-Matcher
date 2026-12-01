import { changePasswordSchema } from './settings'

describe('changePasswordSchema', () => {
  const base = { currentPassword: 'OldPass1', newPassword: 'NewPass22', confirmPassword: 'NewPass22' }

  it('accepts a valid change', () => {
    expect(changePasswordSchema.safeParse(base).success).toBe(true)
  })

  it('rejects mismatched confirmation, weak passwords and reuse of the current password', () => {
    expect(changePasswordSchema.safeParse({ ...base, confirmPassword: 'Other123' }).success).toBe(false)
    expect(changePasswordSchema.safeParse({ ...base, newPassword: 'short1', confirmPassword: 'short1' }).success).toBe(false)
    expect(changePasswordSchema.safeParse({ currentPassword: 'SamePass1', newPassword: 'SamePass1', confirmPassword: 'SamePass1' }).success).toBe(false)
  })
})
