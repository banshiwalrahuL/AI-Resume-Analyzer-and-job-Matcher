import { getPasswordStrength } from '@/utils/passwordStrength'
import { cn } from '@/utils/cn'

const segmentColor = ['', 'bg-[#ff8a8a]', 'bg-[#ffc46b]', 'bg-[#8fe3c2]', 'bg-[#4fe0b0]'] as const

export function PasswordStrengthMeter({ password }: { password: string }) {
  const { score, label, suggestions } = getPasswordStrength(password)

  return (
    <div className="space-y-2">
      <div className="flex gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-colors duration-300',
              segment <= score ? segmentColor[score] : 'bg-white/15',
            )}
          />
        ))}
      </div>
      <p aria-live="polite" className="text-xs">
        <span className="text-muted">Password strength: </span>
        <span className="font-medium">{label}</span>
        {suggestions[0] && <span className="text-muted"> · {suggestions[0]}</span>}
      </p>
    </div>
  )
}
