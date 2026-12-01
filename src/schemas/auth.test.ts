import { forgotPasswordSchema, loginSchema, registerSchema, resetPasswordSchema } from './auth'

const validRegister = {
  fullName: 'Asha Rao',
  email: 'asha@example.com',
  password: 'Passw0rdOK',
  confirmPassword: 'Passw0rdOK',
  acceptedTerms: true,
}

describe('auth schemas', () => {
  it('rejects an invalid login email and empty password', () => {
    const result = loginSchema.safeParse({ email: 'nope', password: '' })
    expect(result.success).toBe(false)
  })

  it('accepts valid registration data', () => {
    expect(registerSchema.safeParse(validRegister).success).toBe(true)
  })

  it('requires matching passwords on the confirm field', () => {
    const result = registerSchema.safeParse({ ...validRegister, confirmPassword: 'different1' })
    expect(result.success).toBe(false)
    if (!result.success) expect(result.error.issues[0]?.path).toEqual(['confirmPassword'])
  })

  it('requires terms acceptance', () => {
    expect(registerSchema.safeParse({ ...validRegister, acceptedTerms: false }).success).toBe(false)
  })

  it('enforces the password rule on reset', () => {
    expect(resetPasswordSchema.safeParse({ password: 'short1', confirmPassword: 'short1' }).success).toBe(false)
    expect(resetPasswordSchema.safeParse({ password: 'lettersonly', confirmPassword: 'lettersonly' }).success).toBe(false)
    expect(resetPasswordSchema.safeParse({ password: 'GoodPass1', confirmPassword: 'GoodPass1' }).success).toBe(true)
  })

  it('validates the forgot-password email', () => {
    expect(forgotPasswordSchema.safeParse({ email: 'a@b.co' }).success).toBe(true)
    expect(forgotPasswordSchema.safeParse({ email: '' }).success).toBe(false)
  })
})
