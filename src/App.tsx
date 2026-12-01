import { QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'framer-motion'
import { RouterProvider } from 'react-router'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { LiquidBackground } from '@/components/common/LiquidBackground'
import { queryClient } from '@/queries/queryClient'
import { router } from '@/routes/router'

export default function App() {
  return (
    <ErrorBoundary>
      <LiquidBackground />
      {/* "user" makes every Framer Motion animation respect prefers-reduced-motion. */}
      <MotionConfig reducedMotion="user">
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </MotionConfig>
    </ErrorBoundary>
  )
}
