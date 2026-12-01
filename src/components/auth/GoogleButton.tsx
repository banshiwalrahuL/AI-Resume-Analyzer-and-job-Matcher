import { useState } from 'react'
import { GlassButton } from '@/components/glass'
import { FormStatus } from '@/components/ui/FormStatus'

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[1.125rem]" aria-hidden="true">
      <path fill="#4285F4" d="M22.5 12.27c0-.8-.07-1.56-.2-2.3H12v4.35h5.9a5.05 5.05 0 0 1-2.19 3.31v2.75h3.55c2.08-1.91 3.24-4.73 3.24-8.11Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.67l-3.55-2.75c-.98.66-2.24 1.05-3.73 1.05-2.87 0-5.3-1.94-6.17-4.55H2.16v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.83 14.08a6.6 6.6 0 0 1 0-4.16V7.08H2.16a11 11 0 0 0 0 9.84l3.67-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.07.56 4.21 1.65l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.16 7.08l3.67 2.84C6.7 7.32 9.13 5.38 12 5.38Z" />
    </svg>
  )
}

/**
 * Google OAuth entry point. The real flow (NestJS + Google OAuth) is connected in the backend phase,
 * so clicking explains that rather than pretending to sign in.
 */
export function GoogleButton({ label }: { label: string }) {
  const [clicked, setClicked] = useState(false)

  return (
    <div className="space-y-3">
      <GlassButton variant="secondary" className="w-full" leadingIcon={<GoogleMark />} onClick={() => setClicked(true)}>
        {label}
      </GlassButton>
      {clicked && <FormStatus tone="info">Google sign-in is not available yet. It will be enabled when the backend is connected.</FormStatus>}
    </div>
  )
}
