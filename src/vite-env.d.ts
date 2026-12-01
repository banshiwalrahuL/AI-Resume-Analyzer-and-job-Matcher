/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the NestJS REST API. Defaults to `/api` when unset. */
  readonly VITE_API_BASE_URL?: string
  /** Dev-only: render protected routes without a session so UI can be previewed. Ignored in production builds. */
  readonly VITE_DEV_AUTH_BYPASS?: string
  /** Dev-only: use labelled mock services instead of the REST API. Ignored in production builds. */
  readonly VITE_USE_MOCK_DATA?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
