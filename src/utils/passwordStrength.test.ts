import { getPasswordStrength } from './passwordStrength'

describe('getPasswordStrength', () => {
  it('returns score 0 for an empty password', () => {
    expect(getPasswordStrength('').score).toBe(0)
  })

  it('caps short passwords at weak', () => {
    expect(getPasswordStrength('Ab1!').score).toBe(1)
  })

  it('rates a long mixed password as strong', () => {
    expect(getPasswordStrength('Correct-Horse-Battery9').score).toBe(4)
  })

  it('suggests how to improve', () => {
    expect(getPasswordStrength('lowercaseonly').suggestions).toContain('Add a number')
  })
})
