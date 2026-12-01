import { jobFiltersSchema } from './jobFilters'

describe('jobFiltersSchema', () => {
  it('parses skills, numbers and enums from URL params', () => {
    const result = jobFiltersSchema.parse({ skills: 'React, TypeScript', minSalary: '600000', locationMode: 'remote', page: '2', internship: 'true' })
    expect(result.skills).toEqual(['React', 'TypeScript'])
    expect(result.minSalary).toBe(600000)
    expect(result.locationMode).toBe('remote')
    expect(result.page).toBe(2)
    expect(result.internship).toBe('true')
  })

  it('ignores invalid values instead of throwing', () => {
    const result = jobFiltersSchema.parse({ minSalary: 'abc', locationMode: 'moon', page: '-4' })
    expect(result.minSalary).toBeUndefined()
    expect(result.locationMode).toBeUndefined()
    expect(result.page).toBeUndefined()
    expect(result.skills).toEqual([])
  })
})
