import { AxiosError, type AxiosResponse } from 'axios'
import { ApiError, toApiError } from './errors'

describe('toApiError', () => {
  it('maps a server response to an ApiError with status and field errors', () => {
    const response = {
      status: 422,
      data: { message: 'Invalid', fieldErrors: { email: ['Required'] } },
    } as AxiosResponse
    const result = toApiError(new AxiosError('fail', 'ERR', undefined, undefined, response))
    expect(result).toBeInstanceOf(ApiError)
    expect(result.statusCode).toBe(422)
    expect(result.fieldErrors?.email).toEqual(['Required'])
  })

  it('reports a network failure with status 0', () => {
    const result = toApiError(new AxiosError('Network Error'))
    expect(result.statusCode).toBe(0)
  })

  it('wraps unknown errors', () => {
    expect(toApiError(new Error('boom')).message).toBe('boom')
  })
})
