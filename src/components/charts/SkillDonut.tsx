import { useReducedMotion } from 'framer-motion'
import { Pie, PieChart, ResponsiveContainer } from 'recharts'
import type { SkillDistributionSlice } from '@/types'
import { chartColors } from './chartColors'

const palette = [chartColors.accent, chartColors.warm, chartColors.blue, chartColors.silver, '#8fe3c2', '#ffa9a9']

/** Donut chart with an HTML legend, so values are readable without relying on color or the SVG. */
export function SkillDonut({ data }: { data: SkillDistributionSlice[] }) {
  const reduceMotion = useReducedMotion()
  const total = data.reduce((sum, slice) => sum + slice.count, 0)
  const slices = data.map((slice, i) => ({ ...slice, fill: palette[i % palette.length] }))

  return (
    <figure className="flex flex-col items-center gap-5">
      <div className="relative size-36 shrink-0" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 144, height: 144 }}>
          <PieChart accessibilityLayer={false}>
            <Pie
              data={slices}
              rootTabIndex={-1}
              dataKey="count"
              nameKey="category"
              innerRadius="68%"
              outerRadius="100%"
              paddingAngle={3}
              stroke="none"
              cornerRadius={6}
              isAnimationActive={!reduceMotion}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 grid place-content-center text-center">
          <span className="text-2xl leading-none font-semibold tabular-nums">{total}</span>
          <span className="text-muted mt-1 text-xs">skills</span>
        </div>
      </div>
      <figcaption className="w-full">
        <p className="sr-only">Skill distribution by category</p>
        <ul className="space-y-2 text-sm">
          {slices.map((slice) => (
            <li key={slice.category} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2">
                <span className="size-2.5 rounded-full" style={{ background: slice.fill }} aria-hidden="true" />
                {slice.category}
              </span>
              <span className="text-secondary tabular-nums">{slice.count}</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}
