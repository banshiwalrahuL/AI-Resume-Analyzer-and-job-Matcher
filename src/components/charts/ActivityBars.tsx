import { useReducedMotion } from 'framer-motion'
import { Bar, BarChart, LabelList, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { chartColors } from './chartColors'

export interface ActivityDatum {
  label: string
  value: number
  fill: string
}

/** Horizontal bars for status counts. Counts are also shown as text by the parent widget. */
export function ActivityBars({ data }: { data: ActivityDatum[] }) {
  const reduceMotion = useReducedMotion()
  const height = data.length * 34 + 8

  return (
    <div aria-hidden="true" style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 280, height }}>
        <BarChart data={data} layout="vertical" accessibilityLayer={false} margin={{ top: 0, right: 28, bottom: 0, left: 0 }} barCategoryGap={8}>
          <XAxis type="number" hide domain={[0, 'dataMax + 1']} />
          <YAxis
            type="category"
            dataKey="label"
            width={92}
            axisLine={false}
            tickLine={false}
            tick={{ fill: chartColors.axis, fontSize: 12 }}
          />
          <Bar dataKey="value" radius={[0, 8, 8, 0]} background={{ fill: 'rgb(255 255 255 / 0.06)', radius: 8 }} isAnimationActive={!reduceMotion}>
            <LabelList dataKey="value" position="right" fill="#f6f8fc" fontSize={12} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
