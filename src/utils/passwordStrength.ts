export type PasswordStrengthScore = 0 | 1 | 2 | 3 | 4

export interface PasswordStrength {
  score: PasswordStrengthScore
  label: string
  suggestions: string[]
}

/**
 * Lightweight, client-side strength hint for the UI.
 * It is guidance only; the backend remains the authority on password policy.
 */
export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return { score: 0, label: 'Enter a password', suggestions: [] }

  const checks = [
    { ok: password.length >= 8, hint: 'Use at least 8 characters' },
    { ok: password.length >= 12, hint: 'Longer passwords are stronger' },
    { ok: /[a-z]/.test(password) && /[A-Z]/.test(password), hint: 'Mix upper and lower case letters' },
    { ok: /\d/.test(password), hint: 'Add a number' },
    { ok: /[^A-Za-z0-9]/.test(password), hint: 'Add a symbol' },
  ]
  const points = checks.filter((c) => c.ok).length
  const suggestions = checks.filter((c) => !c.ok).map((c) => c.hint)

  let score: PasswordStrengthScore = points <= 1 ? 1 : points === 2 ? 2 : points === 3 ? 3 : 4
  if (password.length < 8) score = 1

  const label = ['Enter a password', 'Weak', 'Fair', 'Good', 'Strong'][score] ?? 'Weak'
  return { score, label, suggestions }
}
