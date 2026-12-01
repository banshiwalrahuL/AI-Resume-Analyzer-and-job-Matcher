/** Dev-only escape hatch for previewing protected pages. Always false in production builds. */
export function isDevAuthBypassEnabled(): boolean {
  return import.meta.env.DEV && import.meta.env.VITE_DEV_AUTH_BYPASS === 'true'
}
