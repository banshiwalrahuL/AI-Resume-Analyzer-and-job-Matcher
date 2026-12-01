import { motion } from 'framer-motion'
import { useId } from 'react'

interface ScoreRingProps {
  /** 0-100 */
  value: number
  size?: number
  strokeWidth?: number
  /** Small caption under the number, for example "of 100". */
  caption?: string
  /** Accessible description, e.g. "Resume score: 82 out of 100". */
  label: string
}

/** Circular progress indicator used for resume score and similar 0-100 metrics. */
export function ScoreRing({ value, size = 140, strokeWidth = 10, caption = 'of 100', label }: ScoreRingProps) {
  const gradientId = useId()
  const clamped = Math.min(100, Math.max(0, value))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  return (
    <div role="img" aria-label={label} className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86eaee" />
            <stop offset="100%" stopColor="#22b6c5" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth={strokeWidth} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference * (1 - clamped / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center" aria-hidden="true">
        <span className="text-3xl leading-none font-semibold tabular-nums">{Math.round(clamped)}</span>
        <span className="text-muted mt-1 text-xs">{caption}</span>
      </div>
    </div>
  )
}
