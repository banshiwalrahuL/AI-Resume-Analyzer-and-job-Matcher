import { useId } from 'react'

const STEPS = [0, 25, 50, 75, 100] as const

interface ProgressStepperProps {
  skill: string
  /** 0-100 */
  value: number
  onChange: (percent: number) => void
}

/** Native radio group styled as pills, so arrow-key behaviour and screen-reader semantics come for free. */
export function ProgressStepper({ skill, value, onChange }: ProgressStepperProps) {
  const name = useId()
  const current = Math.round(value / 25) * 25

  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Learning progress for {skill}</legend>
      <div className="grid grid-cols-5 gap-1">
        {STEPS.map((step) => (
          <label key={step} className="block cursor-pointer">
            <input type="radio" name={name} value={step} checked={current === step} onChange={() => onChange(step)} className="peer sr-only" />
            <span className="text-secondary block rounded-lg border border-white/12 bg-white/5 px-1 py-1.5 text-center text-xs tabular-nums transition-colors peer-checked:border-(--color-accent-400) peer-checked:bg-[#46d4dc]/15 peer-checked:text-(--color-accent-400) peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--color-accent-400) hover:bg-white/10">
              {step}%
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
