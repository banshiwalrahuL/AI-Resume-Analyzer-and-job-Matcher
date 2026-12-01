import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import { toApiError } from '@/services/api/errors'

/** Human-readable message for a failed request, with an honest note when the backend is not reachable. */
export function describeApiError(error: unknown): string {
  const apiError = toApiError(error)
  if (apiError.statusCode === 0 || apiError.statusCode === 404 || apiError.statusCode >= 502) {
    return 'The service is not reachable right now. The backend is not connected in this build.'
  }
  return apiError.message
}

/** Map server-side field validation errors onto react-hook-form fields. */
export function applyServerFieldErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
) {
  const fieldErrors = toApiError(error).fieldErrors
  if (!fieldErrors) return
  for (const field of fields) {
    const message = fieldErrors[field]?.[0]
    if (message) setError(field, { type: 'server', message })
  }
}
