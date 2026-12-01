import { formatFileSize, formatRelativeDate, formatSalary } from './format'

describe('format helpers', () => {
  const now = new Date('2025-06-10T12:00:00Z').getTime()

  it('formats relative posting dates', () => {
    expect(formatRelativeDate('2025-06-10T08:00:00Z', now)).toBe('Today')
    expect(formatRelativeDate('2025-06-09T08:00:00Z', now)).toBe('Yesterday')
    expect(formatRelativeDate('2025-06-05T12:00:00Z', now)).toBe('5 days ago')
  })

  it('formats file sizes', () => {
    expect(formatFileSize(500)).toBe('500 B')
    expect(formatFileSize(2048)).toBe('2 KB')
    expect(formatFileSize(3 * 1024 * 1024)).toBe('3.0 MB')
  })

  it('formats salary ranges with period', () => {
    const text = formatSalary({ min: 600000, max: 900000, currency: 'INR', period: 'year' })
    expect(text).toContain('6,00,000')
    expect(text).toContain('9,00,000')
    expect(text.endsWith('/ year')).toBe(true)
  })
})
