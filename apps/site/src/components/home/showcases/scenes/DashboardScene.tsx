'use client'

import type React from 'react'
import { FiCalendar, FiCheck, FiChevronDown } from 'react-icons/fi'
import { AnimatedNumber } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { DemoCursor } from '~/components/home/canvas/DemoCursor'
import { WINDOW } from '~/components/home/scene/chrome'
import { useScene } from '~/components/home/scene/_hooks/useScene'
import type {
  SceneProps,
  SceneScript,
} from '~/components/home/scene/_hooks/useScene'
import { AppFrame, Card, NavList, Photo } from '../AppFrame'

interface DashboardState {
  menu: boolean
  hover: boolean
  week: boolean
  tip: boolean
}

const INITIAL: DashboardState = {
  menu: false,
  hover: false,
  week: false,
  tip: false,
}
const FINAL: DashboardState = { ...INITIAL, week: true, tip: true }

const SCRIPT: SceneScript<DashboardState> = async ({
  update,
  moveTo,
  click,
  dwell,
  zoom,
  unzoom,
}) => {
  await dwell(600)
  await Promise.all([zoom('range-zone', 1.7), moveTo('range')])
  await click()
  update({ menu: true })
  await dwell(350)
  await moveTo('range-7')
  update({ hover: true })
  await dwell(350)
  await click()
  update({ menu: false, hover: false, week: true })
  await unzoom()
  await dwell(1300)
  await Promise.all([zoom('bar', 1.9), moveTo('bar')])
  update({ tip: true })
  await dwell(1500)
  await unzoom()
  await dwell(700)
}

const STATS = [
  {
    label: 'Revenue',
    month: 48210,
    week: 12940,
    format: (value: number) => `$${value.toLocaleString('en-US')}`,
    delta: ['+12.4%', '+18.1%'],
  },
  {
    label: 'Active users',
    month: 3914,
    week: 1206,
    format: (value: number) => value.toLocaleString('en-US'),
    delta: ['+8.2%', '+11.6%'],
  },
  {
    label: 'Conversion',
    month: 42,
    week: 48,
    format: (value: number) => `${(value / 10).toFixed(1)}%`,
    delta: ['+0.3%', '+0.6%'],
  },
  {
    label: 'Churn',
    month: 19,
    week: 14,
    format: (value: number) => `${(value / 10).toFixed(1)}%`,
    delta: ['-0.4%', '-0.5%'],
  },
]

const BARS = {
  month: [52, 64, 48, 70, 58, 76, 62, 80, 66, 72, 60, 84],
  week: [38, 46, 58, 52, 66, 74, 88, 70, 92, 78, 64, 82],
}

const TIP_BAR = 8

const CHANNELS = [
  ['Organic search', 48, 41],
  ['Paid social', 27, 22],
  ['Referral', 15, 24],
  ['Email', 10, 13],
] as const

const INVOICES = [
  ['Acme Inc', '$4,200', 'Paid', 'bg-ds-success text-ds-success'],
  ['Globex', '$1,980', 'Pending', 'bg-ds-warning text-ds-warning'],
  ['Initech', '$3,450', 'Paid', 'bg-ds-success text-ds-success'],
] as const

const RANGES = ['Last 7 days', 'Last 30 days', 'Last 90 days']

const RangeMenu: React.FC<{ open: boolean; hover: boolean; week: boolean }> = ({
  open,
  hover,
  week,
}) => (
  <div
    className={cn(
      'absolute top-full right-0 z-10 mt-1 w-44 rounded-lg border border-ds-default bg-ds-elevation-surface p-1 shadow-ds-elevation-overlay transition-[opacity,translate] duration-200',
      open ? 'opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
    )}
  >
    {RANGES.map(range => {
      const selected = range === (week ? 'Last 7 days' : 'Last 30 days')
      const hovered = hover && range === 'Last 7 days'
      return (
        <span
          key={range}
          data-demo-target={range === 'Last 7 days' ? 'range-7' : undefined}
          className={cn(
            'flex items-center justify-between rounded-md px-space-sm py-1.5 text-ds-label-sm transition-colors duration-150',
            hovered ? 'bg-ds-primary text-ds-primary' : 'text-ds-default'
          )}
        >
          {range}
          {selected && <FiCheck className="size-3.5" />}
        </span>
      )
    })}
  </div>
)

export const DashboardScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, refs, state } = useScene(INITIAL, FINAL, SCRIPT, running)
  const bars = state.week ? BARS.week : BARS.month

  return (
    <div ref={stage} className={cn(WINDOW, 'inset-0 origin-top-left')}>
      <AppFrame page="Analytics" sidebar={<NavList active="Analytics" />}>
        <div className="flex flex-col gap-space-md p-space-lg">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-ds-label-sm text-ds-subtle">Analytics</span>
              <span className="block text-ds-heading-xl text-ds-default">
                Overview
              </span>
            </div>
            <div
              data-demo-target="range-zone"
              className="flex items-center gap-space-md"
            >
              <span className="flex items-center">
                {(['james', 'sarah', 'anthony'] as const).map(person => (
                  <Photo
                    key={person}
                    person={person}
                    className="-ml-2 size-7 border-2 border-(--background-color-ds-elevation-surface-sunken) first:ml-0"
                  />
                ))}
                <span className="-ml-2 flex size-7 items-center justify-center rounded-full border-2 border-(--background-color-ds-elevation-surface-sunken) bg-ds-neutral-subtle text-ds-label-xs text-ds-subtle">
                  +4
                </span>
              </span>
              <div className="relative">
                <span
                  data-demo-target="range"
                  className="flex items-center gap-space-xs rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-1.5 text-ds-label-sm text-ds-default"
                >
                  <FiCalendar className="size-3.5 text-ds-subtle" />
                  {state.week ? 'Last 7 days' : 'Last 30 days'}
                  <FiChevronDown className="size-3.5 text-ds-subtle" />
                </span>
                <RangeMenu
                  open={state.menu}
                  hover={state.hover}
                  week={state.week}
                />
              </div>
            </div>
          </div>
          <div
            data-demo-target="stats"
            className="grid grid-cols-4 gap-space-sm"
          >
            {STATS.map(stat => (
              <Card key={stat.label} padding="sm">
                <span className="text-ds-label-sm text-ds-subtle">
                  {stat.label}
                </span>
                <span className="mt-1 block text-ds-heading-lg text-ds-default tabular-nums">
                  <AnimatedNumber
                    value={state.week ? stat.week : stat.month}
                    format={stat.format}
                  />
                </span>
                <span className="mt-1 inline-block rounded-full bg-ds-success px-1.5 text-ds-label-xs text-ds-success">
                  {stat.delta[state.week ? 1 : 0]}
                </span>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-[1.6fr_1fr] gap-space-sm">
            <Card target="chart" className="flex flex-col">
              <span className="flex items-center justify-between">
                <span className="text-ds-label-md text-ds-default">Sessions</span>
                <span className="text-ds-label-xs text-ds-subtle">
                  {state.week ? 'By day' : 'By week'}
                </span>
              </span>
              <span className="relative mt-space-md flex h-36 items-end gap-1.5 border-b border-ds-default">
                {bars.map((height, index) => (
                  <span
                    key={index}
                    data-demo-target={index === TIP_BAR ? 'bar' : undefined}
                    className={cn(
                      'relative h-full flex-1 origin-bottom rounded-t-[3px] transition-[scale,background-color] duration-700 ease-out',
                      state.tip && index === TIP_BAR
                        ? 'bg-ds-discovery-bold'
                        : 'bg-ds-primary-bold'
                    )}
                    style={{ scale: `1 ${height / 100}` }}
                  />
                ))}
                <span
                  className={cn(
                    'absolute bottom-[96%] -translate-x-1/2 rounded-md bg-ds-neutral-bold px-space-xs py-1 text-ds-label-xs whitespace-nowrap text-ds-inverse shadow-ds-elevation-overlay transition-opacity duration-300',
                    state.tip ? 'opacity-100' : 'opacity-0'
                  )}
                  style={{
                    left: `${((TIP_BAR + 0.5) / BARS.week.length) * 100}%`,
                  }}
                >
                  Thu, 1,204 sessions
                </span>
              </span>
            </Card>
            <Card>
              <span className="text-ds-label-md text-ds-default">
                Top channels
              </span>
              <span className="mt-space-sm flex flex-col gap-space-sm">
                {CHANNELS.map(([label, month, week]) => (
                  <span key={label} className="flex flex-col gap-1">
                    <span className="flex justify-between text-ds-label-xs">
                      <span className="text-ds-default">{label}</span>
                      <span className="text-ds-subtle tabular-nums">
                        {state.week ? week : month}%
                      </span>
                    </span>
                    <span className="h-1.5 rounded-full bg-ds-neutral-subtle">
                      <span
                        className="block h-full rounded-full bg-ds-discovery-bold transition-[width] duration-700 ease-out"
                        style={{ width: `${state.week ? week : month}%` }}
                      />
                    </span>
                  </span>
                ))}
              </span>
            </Card>
          </div>
          <Card padding="none">
            <span className="block border-b border-ds-default px-space-md py-space-sm text-ds-label-md text-ds-default">
              Recent invoices
            </span>
            {INVOICES.map(([name, amount, status, tone]) => (
              <span
                key={name}
                className="grid grid-cols-[1fr_6rem_5rem] items-center border-b border-ds-default px-space-md py-space-xs text-ds-label-sm last:border-b-0"
              >
                <span className="text-ds-default">{name}</span>
                <span className="text-ds-subtle tabular-nums">{amount}</span>
                <span
                  className={cn(
                    'justify-self-end rounded-full px-1.5 text-ds-label-xs',
                    tone
                  )}
                >
                  {status}
                </span>
              </span>
            ))}
          </Card>
        </div>
      </AppFrame>
      <DemoCursor refs={refs} name="You" />
    </div>
  )
}
