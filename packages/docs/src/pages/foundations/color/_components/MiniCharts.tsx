import React from 'react'
import { cn } from '@ui/utils/tailwind'

const TEXT = 'var(--text-color-ds-subtle)'
const GRID = 'var(--border-color-ds-default)'
const AXIS = 'var(--border-color-ds-bold)'

export const chartVar = (name: string) =>
  name.startsWith('var(') || name.startsWith('#')
    ? name
    : `var(--chart-ds-${name})`

const ticks = (max: number, count: number) =>
  Array.from({ length: count + 1 }, (_, i) => (max / count) * i)

export const niceMax = (value: number, count = 4) => {
  if (value <= 0) return count
  const step = value / count
  const magnitude = 10 ** Math.floor(Math.log10(step))
  const nice =
    [1, 1.5, 2, 2.5, 4, 5, 10].find(factor => factor * magnitude >= step) ?? 10
  return nice * magnitude * count
}

export const spreadLabels = (positions: number[], gap = 13) => {
  const order = positions.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y)
  for (let k = 1; k < order.length; k++)
    if (order[k].y - order[k - 1].y < gap) order[k].y = order[k - 1].y + gap
  const result = [...positions]
  for (const { y, i } of order) result[i] = y
  return result
}

const formatTick = (value: number) =>
  value >= 1000 ? `${Math.round(value / 100) / 10}k` : `${Math.round(value)}`

interface FrameProps {
  width: number
  height: number
  max: number
  gridLines: number
  left: number
  bottom: number
  top: number
  right: number
  showAxis: boolean
  children: React.ReactNode
  label: string
  className?: string
}

const Frame: React.FC<FrameProps> = ({
  width,
  height,
  max,
  gridLines,
  left,
  bottom,
  top,
  right,
  showAxis,
  children,
  label,
  className,
}) => {
  const plotHeight = height - top - bottom
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${width} ${height}`}
      className={cn('block h-auto w-full overflow-visible', className)}
    >
      {ticks(max, gridLines).map(tick => {
        const y = top + plotHeight - (tick / max) * plotHeight
        return (
          <g key={tick}>
            <line
              x1={left}
              x2={width - right}
              y1={y}
              y2={y}
              stroke={tick === 0 && showAxis ? AXIS : GRID}
              strokeWidth={1}
            />
            {showAxis ? (
              <text
                x={left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize={11}
                fill={TEXT}
              >
                {formatTick(tick)}
              </text>
            ) : null}
          </g>
        )
      })}
      {children}
    </svg>
  )
}

export interface ColumnDatum {
  label: string
  value: number
  color: string
  opacity?: number
  icon?: React.ReactNode
}

export interface ColumnChartProps {
  data: ColumnDatum[]
  label: string
  max?: number
  width?: number
  height?: number
  gridLines?: number
  showAxis?: boolean
  showValues?: boolean
  className?: string
}

export const ColumnChart: React.FC<ColumnChartProps> = ({
  data,
  label,
  max: maxProp,
  width = 400,
  height = 200,
  gridLines = 4,
  showAxis = true,
  showValues = false,
  className,
}) => {
  const max =
    maxProp ?? niceMax(Math.max(...data.map(d => d.value)) * 1.05, gridLines)
  const left = showAxis ? 36 : 8
  const right = 8
  const top = showValues ? 20 : 8
  const icons = data.some(d => d.icon)
  const bottom = icons ? 48 : 24
  const plotWidth = width - left - right
  const plotHeight = height - top - bottom
  const band = plotWidth / data.length
  const barWidth = Math.min(band * 0.56, 48)
  return (
    <Frame
      {...{
        width,
        height,
        max,
        gridLines,
        left,
        bottom,
        top,
        right,
        showAxis,
        label,
        className,
      }}
    >
      {data.map((datum, i) => {
        const h = (datum.value / max) * plotHeight
        const x = left + band * i + (band - barWidth) / 2
        const y = top + plotHeight - h
        const cx = x + barWidth / 2
        return (
          <g key={datum.label}>
            <path
              d={`M${x},${y + h} V${y + 3} Q${x},${y} ${x + 3},${y} H${x + barWidth - 3} Q${x + barWidth},${y} ${x + barWidth},${y + 3} V${y + h} Z`}
              fill={chartVar(datum.color)}
              opacity={datum.opacity ?? 1}
            />
            {showValues ? (
              <text
                x={cx}
                y={y - 6}
                textAnchor="middle"
                fontSize={11}
                fontWeight={600}
                fill="var(--text-color-ds-default)"
                opacity={datum.opacity ?? 1}
              >
                {datum.value}
              </text>
            ) : null}
            {datum.icon ? (
              <foreignObject
                x={cx - 9}
                y={top + plotHeight + 6}
                width={18}
                height={18}
              >
                <span className="flex size-[18px] items-center justify-center">
                  {datum.icon}
                </span>
              </foreignObject>
            ) : null}
            <text
              x={cx}
              y={height - 6}
              textAnchor="middle"
              fontSize={11}
              fill={TEXT}
            >
              {datum.label}
            </text>
          </g>
        )
      })}
    </Frame>
  )
}

ColumnChart.displayName = 'ColumnChart'

export interface StackSeries {
  label: string
  color: string
  values: number[]
}

export interface StackedColumnChartProps {
  categories: string[]
  series: StackSeries[]
  label: string
  max?: number
  width?: number
  height?: number
  gridLines?: number
  showAxis?: boolean
  focus?: { series: number; category: number; color?: string; dim?: number }
  className?: string
}

export const StackedColumnChart: React.FC<StackedColumnChartProps> = ({
  categories,
  series,
  label,
  max,
  width = 400,
  height = 200,
  gridLines = 4,
  showAxis = true,
  focus,
  className,
}) => {
  const totals = categories.map((_, c) =>
    series.reduce((sum, s) => sum + (s.values[c] ?? 0), 0)
  )
  const top = 8
  const max_ = max ?? niceMax(Math.max(...totals) * 1.05, gridLines)
  const left = showAxis ? 36 : 8
  const right = 8
  const bottom = 24
  const plotWidth = width - left - right
  const plotHeight = height - top - bottom
  const band = plotWidth / categories.length
  const barWidth = Math.min(band * 0.56, 48)
  return (
    <Frame
      {...{
        width,
        height,
        gridLines,
        left,
        bottom,
        top,
        right,
        showAxis,
        label,
        className,
      }}
      max={max_}
    >
      {categories.map((category, c) => {
        const x = left + band * c + (band - barWidth) / 2
        let base = top + plotHeight
        return (
          <g key={category}>
            {series.map((s, i) => {
              const h = ((s.values[c] ?? 0) / max_) * plotHeight
              base -= h
              const focused = focus?.series === i && focus?.category === c
              const opacity = focus && !focused ? (focus.dim ?? 0.15) : 1
              const fill =
                focused && focus?.color
                  ? chartVar(focus.color)
                  : chartVar(s.color)
              return (
                <rect
                  key={s.label}
                  x={x}
                  y={base}
                  width={barWidth}
                  height={Math.max(h - 1, 0)}
                  fill={fill}
                  opacity={opacity}
                />
              )
            })}
            <text
              x={x + barWidth / 2}
              y={height - 6}
              textAnchor="middle"
              fontSize={11}
              fill={TEXT}
            >
              {category}
            </text>
          </g>
        )
      })}
    </Frame>
  )
}

StackedColumnChart.displayName = 'StackedColumnChart'

export interface LineSeries {
  label: string
  color: string
  values: number[]
  dashed?: boolean
  strokeWidth?: number
  opacity?: number
}

export interface LineChartProps {
  categories: string[]
  series: LineSeries[]
  label: string
  max?: number
  width?: number
  height?: number
  gridLines?: number
  showAxis?: boolean
  endLabels?: boolean
  area?: boolean
  className?: string
}

export const LineChart: React.FC<LineChartProps> = ({
  categories,
  series,
  label,
  max: maxProp,
  width = 400,
  height = 200,
  gridLines = 4,
  showAxis = true,
  endLabels = false,
  area = false,
  className,
}) => {
  const max =
    maxProp ??
    niceMax(Math.max(...series.flatMap(s => s.values)) * 1.05, gridLines)
  const left = showAxis ? 36 : 8
  const right = endLabels ? 84 : 12
  const top = 8
  const bottom = 24
  const plotWidth = width - left - right
  const plotHeight = height - top - bottom
  const step = plotWidth / Math.max(categories.length - 1, 1)
  const point = (value: number, i: number) =>
    [left + step * i, top + plotHeight - (value / max) * plotHeight] as const
  const labelY = spreadLabels(
    series.map(s => point(s.values[s.values.length - 1], 0)[1])
  )
  return (
    <Frame
      {...{
        width,
        height,
        max,
        gridLines,
        left,
        bottom,
        top,
        right,
        showAxis,
        label,
        className,
      }}
    >
      {categories.map((category, i) => (
        <text
          key={category}
          x={left + step * i}
          y={height - 6}
          textAnchor="middle"
          fontSize={11}
          fill={TEXT}
        >
          {category}
        </text>
      ))}
      {series.map((s, index) => {
        const points = s.values.map(point)
        const d = points
          .map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`)
          .join(' ')
        const [lastX] = points[points.length - 1]
        return (
          <g key={s.label} opacity={s.opacity ?? 1}>
            {area && !s.dashed ? (
              <path
                d={`${d} L${lastX},${top + plotHeight} L${left},${top + plotHeight} Z`}
                fill={chartVar(s.color)}
                opacity={0.12}
              />
            ) : null}
            <path
              d={d}
              fill="none"
              stroke={chartVar(s.color)}
              strokeWidth={s.strokeWidth ?? 2}
              strokeDasharray={s.dashed ? '5 4' : undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {endLabels ? (
              <text
                x={lastX + 8}
                y={labelY[index] + 4}
                fontSize={11}
                fontWeight={600}
                fill="var(--text-color-ds-default)"
              >
                {s.label}
              </text>
            ) : null}
          </g>
        )
      })}
    </Frame>
  )
}

LineChart.displayName = 'LineChart'

export interface DonutSegment {
  label: string
  value: number
  color: string
}

export interface DonutChartProps {
  data: DonutSegment[]
  label: string
  size?: number
  thickness?: number
  className?: string
}

export const DonutChart: React.FC<DonutChartProps> = ({
  data,
  label,
  size = 160,
  thickness = 28,
  className,
}) => {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const r = (size - thickness) / 2
  const circumference = 2 * Math.PI * r
  let offset = 0
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={cn('block shrink-0', className)}
    >
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        {data.map(segment => {
          const length = (segment.value / total) * circumference
          const dash = `${Math.max(length - 2, 0)} ${circumference}`
          const circle = (
            <circle
              key={segment.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={chartVar(segment.color)}
              strokeWidth={thickness}
              strokeDasharray={dash}
              strokeDashoffset={-offset}
            />
          )
          offset += length
          return circle
        })}
      </g>
    </svg>
  )
}

DonutChart.displayName = 'DonutChart'

export interface LegendItem {
  label: string
  color: string
  dashed?: boolean
}

export interface ChartLegendProps {
  items: LegendItem[]
  className?: string
}

export const ChartLegend: React.FC<ChartLegendProps> = ({
  items,
  className,
}) => (
  <ul
    className={cn(
      'm-0! flex list-none! flex-wrap gap-x-space-md gap-y-space-xs p-0! text-label-sm text-ds-subtle',
      className
    )}
  >
    {items.map(item => (
      <li key={item.label} className="m-0! flex items-center gap-1.5">
        {item.dashed ? (
          <span
            aria-hidden
            className="h-0 w-4 border-t-2 border-dashed"
            style={{ borderColor: chartVar(item.color) }}
          />
        ) : (
          <span
            aria-hidden
            className="size-2.5 rounded-full"
            style={{ background: chartVar(item.color) }}
          />
        )}
        {item.label}
      </li>
    ))}
  </ul>
)

ChartLegend.displayName = 'ChartLegend'
