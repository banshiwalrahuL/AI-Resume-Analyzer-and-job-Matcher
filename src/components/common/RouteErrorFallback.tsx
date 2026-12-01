import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { paths } from '@/routes/paths'

export function RouteErrorFallback() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'This page failed to load. Please try again.'

  return (
    <main role="alert" className="grid min-h-screen place-items-center p-6 text-center text-white">
      <div>
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-white/70">{message}</p>
        <Link to={paths.landing} className="mt-4 inline-block underline underline-offset-4">
          Back to home
        </Link>
      </div>
    </main>
  )
}
