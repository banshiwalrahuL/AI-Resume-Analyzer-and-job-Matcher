/** Shape of a normalised API failure surfaced to the UI. */
export interface ApiErrorBody {
  statusCode: number
  message: string
  /** Field-level validation messages, keyed by field name. */
  fieldErrors?: Record<string, string[]>
}

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export interface PageQuery {
  page?: number
  pageSize?: number
}
