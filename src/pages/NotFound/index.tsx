import { Link } from 'react-router'
import { paths } from '@/routes/paths'

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center text-white">
      <div>
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-white/70">The page you are looking for does not exist.</p>
        <Link to={paths.landing} className="mt-4 inline-block underline underline-offset-4">
          Back to home
        </Link>
      </div>
    </main>
  )
}
