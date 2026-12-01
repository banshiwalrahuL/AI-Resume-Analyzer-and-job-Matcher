import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// Kept separate from vite.config.ts so the Figma Make plugins are not loaded during tests.
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: false,
    // Tests must not depend on a developer's local .env.local preview flags.
    env: { VITE_DEV_AUTH_BYPASS: 'false', VITE_USE_MOCK_DATA: 'false' },
  },
})
