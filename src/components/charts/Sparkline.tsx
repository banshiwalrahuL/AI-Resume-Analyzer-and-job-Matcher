import { useReducedMotion } from 'framer-motion'
import { useId } from 'react'
import { Area, AreaChart, ResponsiveContainer, YAxis } from 'recharts'
import { chartColors } from './chartColors'

interface SparklineProps {
  data: { label: string; value: number }[]
  /** Text alternative describing the trend. */
  label: string
  /** Fixed pixel height, or "fill" to take the height of the parent. */
  height?: number | 'fill'
}

/** Minimal trend line for small widgets. The label provides the accessible description. */
export function Sparkline({ data, label, height = 64 }: SparklineProps) {
  const gradientId = useId()
  const reduceMotion = useReducedMotion()

  return (
    <div role="img" aria-label={label} style={{ height: height === 'fill' ? '100%' : height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 240, height: height === 'fill' ? 64 : height }}>
        <AreaChart data={data} accessibilityLayer={false} margin={{ top: 6, right: 4, bottom: 0, left: 4 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={chartColors.accent} stopOpacity={0.45} />
              <stop offset="100%" stopColor={chartColors.accent} stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis hide domain={['dataMin - 8', 'dataMax + 4']} />
          <Area
            type="monotone"
            dataKey="value"
            stroke={chartColors.accent}
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            isAnimationActive={!reduceMotion}
            animationDuration={900}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
