import axios from 'axios'
import { useAuthStore } from '@/store/auth.store'
import { toApiError } from './errors'

/** The only place a backend base URL is read. UI components never see it. */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  timeout: 20_000,
  headers: { Accept: 'application/json' },
})

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = toApiError(error)
    if (apiError.statusCode === 401) useAuthStore.getState().clearSession()
    return Promise.reject(apiError)
  },
)
