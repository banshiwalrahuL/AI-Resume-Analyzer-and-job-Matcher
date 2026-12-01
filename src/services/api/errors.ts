import { isAxiosError } from 'axios'
import type { ApiErrorBody } from '@/types'

export class ApiError extends Error {
  readonly statusCode: number
  readonly fieldErrors?: Record<string, string[]>

  constructor({ statusCode, message, fieldErrors }: ApiErrorBody) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
    this.fieldErrors = fieldErrors
  }
}

/** Convert any thrown value into an ApiError so the UI handles a single error shape. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error
  if (isAxiosError<Partial<ApiErrorBody>>(error)) {
    if (!error.response) {
      return new ApiError({ statusCode: 0, message: 'Unable to reach the server. Check your connection and try again.' })
    }
    const { status, data } = error.response
    return new ApiError({
      statusCode: status,
      message: data?.message ?? 'Something went wrong. Please try again.',
      fieldErrors: data?.fieldErrors,
    })
  }
  return new ApiError({ statusCode: 0, message: error instanceof Error ? error.message : 'Unexpected error.' })
}
