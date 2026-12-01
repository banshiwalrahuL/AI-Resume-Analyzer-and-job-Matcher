import { useReducedMotion } from 'framer-motion'
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from 'recharts'
import { chartColors } from './chartColors'

export interface RadarDatum {
  label: string
  score: number
}

/** Radar of section scores. The parent renders the same numbers as text for assistive tech. */
export function SectionRadar({ data }: { data: RadarDatum[] }) {
  const reduceMotion = useReducedMotion()
  return (
    <div aria-hidden="true" className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 288 }}>
        <RadarChart data={data} accessibilityLayer={false} outerRadius="72%">
          <PolarGrid stroke={chartColors.grid} />
          <PolarAngleAxis dataKey="label" tick={{ fill: chartColors.axis, fontSize: 12 }} />
          <Radar dataKey="score" stroke={chartColors.accent} strokeWidth={2} fill={chartColors.accent} fillOpacity={0.28} isAnimationActive={!reduceMotion} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
