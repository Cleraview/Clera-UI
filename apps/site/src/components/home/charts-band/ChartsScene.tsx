'use client'

import type React from 'react'
import { FiBarChart2, FiPieChart, FiTrendingUp } from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import { DemoCursor } from '~/components/home/canvas/DemoCursor'
import { WINDOW, WindowBar } from '~/components/home/scene/chrome'
import { useScene } from '~/components/home/scene/useScene'
import type { SceneProps, SceneScript } from '~/components/home/scene/useScene'
import './charts-band.style.css'

type ChartType = 'bar' | 'line' | 'donut'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const REVENUE = [42, 58, 51, 74, 66, 88, 97]
const VISITS = [30, 46, 38, 62, 55, 71, 84]

const SHARE = [
  { name: 'Direct', value: 42, color: 'var(--chart-ds-categorical-1)' },
  { name: 'Search', value: 28, color: 'var(--chart-ds-categorical-2)' },
  { name: 'Social', value: 18, color: 'var(--chart-ds-categorical-3)' },
  { name: 'Email', value: 12, color: 'var(--chart-ds-categorical-4)' },
]

const TABS: { type: ChartType; label: string; icon: typeof FiBarChart2 }[] = [
  { type: 'bar', label: 'Bar', icon: FiBarChart2 },
  { type: 'line', label: 'Line', icon: FiTrendingUp },
  { type: 'donut', label: 'Donut', icon: FiPieChart },
]

interface ChartsState {
  type: ChartType
  hover: number | null
}

const INITIAL: ChartsState = { type: 'bar', hover: null }

const FINAL: ChartsState = { type: 'line', hover: 5 }

const SCRIPT: SceneScript<ChartsState> = async ({
  update,
  moveTo,
  click,
  dwell,
}) => {
  await dwell(1600)
  await moveTo('point-5')
  update({ hover: 5 })
  await dwell(1800)
  update({ hover: null })
  await moveTo('tab-line')
  await dwell(250)
  await click()
  update({ type: 'line' })
  await dwell(1800)
  await moveTo('point-3')
  update({ hover: 3 })
  await dwell(1800)
  update({ hover: null })
  await moveTo('tab-donut')
  await dwell(250)
  await click()
  update({ type: 'donut' })
  await dwell(1600)
  await moveTo('slice-0')
  update({ hover: 0 })
  await dwell(2200)
  update({ hover: null })
  await moveTo('tab-bar')
  await dwell(250)
  await click()
  update({ type: 'bar' })
  await dwell(2600)
}

const Tooltip: React.FC<{
  title: string
  rows: [string, string, string][]
}> = ({ title, rows }) => (
  <div className="pointer-events-none rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-space-xs whitespace-nowrap shadow-ds-elevation-overlay motion-safe:animate-ds-fade-in">
    <p className="text-label-sm font-semibold text-ds-default">{title}</p>
    {rows.map(([name, value, color]) => (
      <p
        key={name}
        className="flex items-center gap-space-xs text-label-sm text-ds-subtle"
      >
        <span className="size-2 rounded-full" style={{ background: color }} />
        {name}
        <span className="ml-auto pl-space-sm font-semibold text-ds-default">
          {value}
        </span>
      </p>
    ))}
  </div>
)

const BarChart: React.FC<{ hover: number | null }> = ({ hover }) => (
  <div className="relative flex h-full items-end gap-space-sm">
    {REVENUE.map((value, index) => (
      <div
        key={DAYS[index]}
        data-demo-target={`point-${index}`}
        className="relative flex h-full flex-1 items-end"
      >
        <span
          className={cn(
            'chart-grow block w-full origin-bottom rounded-t-sm transition-opacity',
            hover !== null && hover !== index && 'opacity-40'
          )}
          style={{
            height: `${value}%`,
            background: 'var(--chart-ds-categorical-1)',
            animationDelay: `${index * 70}ms`,
          }}
        />
        {hover === index && (
          <div className="absolute bottom-[calc(100%+0.5rem)] left-1/2 z-10 -translate-x-1/2">
            <Tooltip
              title={DAYS[index]}
              rows={[
                ['Revenue', `$${value}k`, 'var(--chart-ds-categorical-1)'],
              ]}
            />
          </div>
        )}
      </div>
    ))}
  </div>
)

const linePoints = (values: number[]) =>
  values.map((value, index) => [
    (index / (values.length - 1)) * 100,
    100 - value,
  ])

const LineChart: React.FC<{ hover: number | null }> = ({ hover }) => {
  const series = [
    {
      name: 'Revenue',
      values: REVENUE,
      color: 'var(--chart-ds-categorical-1)',
    },
    { name: 'Visits', values: VISITS, color: 'var(--chart-ds-categorical-2)' },
  ]
  return (
    <div className="relative h-full">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="chart-draw absolute inset-0 size-full overflow-visible"
      >
        {series.map(line => (
          <polyline
            key={line.name}
            points={linePoints(line.values)
              .map(point => point.join(','))
              .join(' ')}
            fill="none"
            stroke={line.color}
            strokeWidth={2.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {hover !== null && (
          <line
            x1={(hover / (DAYS.length - 1)) * 100}
            x2={(hover / (DAYS.length - 1)) * 100}
            y1={0}
            y2={100}
            stroke="var(--border-color-ds-bold)"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
      {linePoints(REVENUE).map(([x, y], index) => (
        <span
          key={DAYS[index]}
          data-demo-target={`point-${index}`}
          className={cn(
            'absolute size-2.5 -translate-1/2 rounded-full border-2 border-ds-default bg-ds-elevation-surface transition-transform',
            hover === index && 'scale-150'
          )}
          style={{
            left: `${x}%`,
            top: `${y}%`,
            borderColor: 'var(--chart-ds-categorical-1)',
          }}
        />
      ))}
      {hover !== null && (
        <div
          className="absolute top-0 z-10 -translate-x-1/2"
          style={{
            left: `${Math.min(80, Math.max(20, (hover / (DAYS.length - 1)) * 100))}%`,
          }}
        >
          <Tooltip
            title={DAYS[hover]}
            rows={series.map(line => [
              line.name,
              line.name === 'Revenue'
                ? `$${line.values[hover]}k`
                : `${line.values[hover]}k`,
              line.color,
            ])}
          />
        </div>
      )}
    </div>
  )
}

const DonutChart: React.FC<{ hover: number | null }> = ({ hover }) => {
  let offset = 0
  return (
    <div className="flex h-full items-center justify-center gap-space-xl">
      <div className="relative aspect-square h-full max-h-44">
        <svg viewBox="0 0 42 42" className="size-full -rotate-90">
          {SHARE.map((slice, index) => {
            const dash = `${slice.value - 1} ${101 - slice.value}`
            const circle = (
              <circle
                key={slice.name}
                data-demo-target={`slice-${index}`}
                cx={21}
                cy={21}
                r={15.9}
                fill="none"
                pathLength={100}
                stroke={slice.color}
                strokeWidth={hover === index ? 7 : 5.5}
                strokeDasharray={dash}
                strokeDashoffset={-offset}
                className="chart-sweep transition-[stroke-width]"
                style={{ animationDelay: `${index * 120}ms` }}
              />
            )
            offset += slice.value
            return circle
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-heading-lg text-ds-default">
            {hover !== null ? `${SHARE[hover].value}%` : '12.4k'}
          </p>
          <p className="text-label-sm text-ds-subtle">
            {hover !== null ? SHARE[hover].name : 'Visits'}
          </p>
        </div>
      </div>
      <ul className="flex list-none flex-col gap-space-xs max-sm:hidden">
        {SHARE.map((slice, index) => (
          <li
            key={slice.name}
            className={cn(
              'flex items-center gap-space-xs text-label-md transition-colors',
              hover === index ? 'text-ds-default' : 'text-ds-subtle'
            )}
          >
            <span
              className="size-2.5 rounded-full"
              style={{ background: slice.color }}
            />
            {slice.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

const TITLES: Record<ChartType, string> = {
  bar: 'Revenue this week',
  line: 'Revenue and visits',
  donut: 'Visits by channel',
}

export const ChartsScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, refs, state } = useScene(INITIAL, FINAL, SCRIPT, running)

  return (
    <div ref={stage} className="absolute inset-0">
      <div
        className={cn(
          WINDOW,
          'inset-x-space-md top-space-lg bottom-space-lg mx-auto max-w-[34rem] lg:inset-x-0 lg:top-1/2 lg:bottom-auto lg:h-[24rem] lg:-translate-y-1/2'
        )}
      >
        <WindowBar title="Analytics" icon={FiBarChart2} />
        <div className="flex items-center justify-between gap-space-md px-space-md pt-space-md sm:px-space-lg">
          <div>
            <p className="text-label-sm text-ds-subtle">{TITLES[state.type]}</p>
            <p className="text-heading-xl text-ds-default">$482k</p>
          </div>
          <div className="flex rounded-md bg-ds-elevation-surface-sunken p-0.5">
            {TABS.map(tab => (
              <span
                key={tab.type}
                data-demo-target={`tab-${tab.type}`}
                className={cn(
                  'flex items-center gap-1 rounded-sm px-space-sm py-1 text-label-sm transition-colors',
                  state.type === tab.type
                    ? 'bg-ds-elevation-surface text-ds-default shadow-sm'
                    : 'text-ds-subtle'
                )}
              >
                <tab.icon className="size-3.5" />
                <span className="max-sm:hidden">{tab.label}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="min-h-0 flex-1 px-space-md pt-space-2xl pb-space-md sm:px-space-lg">
          <div key={state.type} className="h-full">
            {state.type === 'bar' && <BarChart hover={state.hover} />}
            {state.type === 'line' && <LineChart hover={state.hover} />}
            {state.type === 'donut' && <DonutChart hover={state.hover} />}
          </div>
        </div>
        {state.type !== 'donut' && (
          <div className="flex justify-between border-t border-ds-default px-space-md py-space-xs text-label-sm text-ds-subtle sm:px-space-lg">
            {DAYS.map(day => (
              <span key={day}>{day}</span>
            ))}
          </div>
        )}
      </div>
      <DemoCursor refs={refs} name="You" />
    </div>
  )
}
