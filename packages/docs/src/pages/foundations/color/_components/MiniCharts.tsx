import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { chartVar } from '@/pages/foundations/color/_utils/chartVar'
import {
  ticks,
  niceMax,
  formatTick,
} from '@/pages/foundations/color/_utils/chartScale'
import { spreadLabels } from '@/pages/foundations/color/_utils/spreadLabels'

const TEXT = 'var(--text-color-ds-subtle)'
const GRID = 'var(--border-color-ds-default)'
const AXIS = 'var(--border-color-ds-bold)'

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
    maxProp ??
    niceMax(Math.max(...data.map(datum => datum.value)) * 1.05, gridLines)
  const left = showAxis ? 36 : 8
  const right = 8
  const top = showValues ? 20 : 8
  const icons = data.some(datum => datum.icon)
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
      {data.map((datum, index) => {
        const barHeight = (datum.value / max) * plotHeight
        const x = left + band * index + (band - barWidth) / 2
        const y = top + plotHeight - barHeight
        const cx = x + barWidth / 2
        return (
          <g key={datum.label}>
            <path
              d={`M${x},${y + barHeight} V${y + 3} Q${x},${y} ${x + 3},${y} H${x + barWidth - 3} Q${x + barWidth},${y} ${x + barWidth},${y + 3} V${y + barHeight} Z`}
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
  const totals = categories.map((_, categoryIndex) =>
    series.reduce((sum, entry) => sum + (entry.values[categoryIndex] ?? 0), 0)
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
      {categories.map((category, categoryIndex) => {
        const x = left + band * categoryIndex + (band - barWidth) / 2
        let base = top + plotHeight
        return (
          <g key={category}>
            {series.map((entry, seriesIndex) => {
              const barHeight =
                ((entry.values[categoryIndex] ?? 0) / max_) * plotHeight
              base -= barHeight
              const focused =
                focus?.series === seriesIndex &&
                focus?.category === categoryIndex
              const opacity = focus && !focused ? (focus.dim ?? 0.15) : 1
              const fill =
                focused && focus?.color
                  ? chartVar(focus.color)
                  : chartVar(entry.color)
              return (
                <rect
                  key={entry.label}
                  x={x}
                  y={base}
                  width={barWidth}
                  height={Math.max(barHeight - 1, 0)}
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
    niceMax(
      Math.max(...series.flatMap(entry => entry.values)) * 1.05,
      gridLines
    )
  const left = showAxis ? 36 : 8
  const right = endLabels ? 84 : 12
  const top = 8
  const bottom = 24
  const plotWidth = width - left - right
  const plotHeight = height - top - bottom
  const step = plotWidth / Math.max(categories.length - 1, 1)
  const point = (value: number, index: number) =>
    [
      left + step * index,
      top + plotHeight - (value / max) * plotHeight,
    ] as const
  const labelY = spreadLabels(
    series.map(entry => point(entry.values[entry.values.length - 1], 0)[1])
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
      {categories.map((category, index) => (
        <text
          key={category}
          x={left + step * index}
          y={height - 6}
          textAnchor="middle"
          fontSize={11}
          fill={TEXT}
        >
          {category}
        </text>
      ))}
      {series.map((entry, index) => {
        const points = entry.values.map(point)
        const path = points
          .map(([x, y], pointIndex) => `${pointIndex ? 'L' : 'M'}${x},${y}`)
          .join(' ')
        const [lastX] = points[points.length - 1]
        return (
          <g key={entry.label} opacity={entry.opacity ?? 1}>
            {area && !entry.dashed ? (
              <path
                d={`${path} L${lastX},${top + plotHeight} L${left},${top + plotHeight} Z`}
                fill={chartVar(entry.color)}
                opacity={0.12}
              />
            ) : null}
            <path
              d={path}
              fill="none"
              stroke={chartVar(entry.color)}
              strokeWidth={entry.strokeWidth ?? 2}
              strokeDasharray={entry.dashed ? '5 4' : undefined}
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
                {entry.label}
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
  const total = data.reduce((sum, datum) => sum + datum.value, 0)
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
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
              r={radius}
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
      'm-0! flex list-none! flex-wrap gap-x-space-md gap-y-space-xs p-0! text-ds-label-sm text-ds-subtle',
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
