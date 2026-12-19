import React from 'react'
import { MdCheckCircle, MdEdit, MdError, MdSchedule } from 'react-icons/md'
import { cn } from '@ui/utils/tailwind'
import {
  ChartLegend,
  ColumnChart,
  DonutChart,
  LineChart,
  StackedColumnChart,
} from '@/pages/foundations/color/_components/MiniCharts'
import { Marker, SceneCanvas, StepBadge } from './Annotate'

const swatch = (name: string) => `var(--${name})`

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']

const Spot: React.FC<{ n: number; x: number; y: number }> = ({ n, x, y }) => (
  <span className="absolute" style={{ left: x - 14, top: y - 14 }}>
    <StepBadge className="size-7 text-xs">{n}</StepBadge>
  </span>
)

const Leader: React.FC<{ x1: number; x2: number; y: number }> = ({
  x1,
  x2,
  y,
}) => (
  <span
    className="absolute h-px border-t border-dashed border-(--text-color-ds-default)"
    style={{ left: Math.min(x1, x2), top: y, width: Math.abs(x2 - x1) }}
  />
)

const plotY = (value: number) => 136 + 8 + 188 - (value / 60000) * 188

export const AnatomyScene: React.FC = () => (
  <SceneCanvas height={400}>
    <div className="absolute top-[32px] left-[72px] h-[348px] w-[636px] rounded-lg border border-ds-default bg-ds-elevation-surface p-space-lg">
      <div className="flex flex-col">
        <span className="text-heading-sm">Monthly recurring revenue</span>
        <span className="text-body-sm text-ds-subtle">
          Paid plans, January to August
        </span>
      </div>
      <ChartLegend
        className="mt-space-sm"
        items={[
          { label: 'Pro', color: 'categorical-1' },
          { label: 'Team', color: 'categorical-2' },
          { label: 'Pro average', color: 'neutral', dashed: true },
        ]}
      />
      <div className="absolute top-[104px] left-[24px] w-[588px]">
        <LineChart
          label="Monthly recurring revenue for Pro and Team plans"
          categories={months}
          max={60000}
          width={588}
          height={220}
          series={[
            {
              label: 'Pro',
              color: 'categorical-1',
              values: [22000, 26000, 25000, 31000, 34000, 38000, 41000, 44000],
            },
            {
              label: 'Team',
              color: 'categorical-2',
              values: [12000, 14000, 17000, 16000, 20000, 23000, 25000, 29000],
            },
            {
              label: 'Pro average',
              color: 'neutral',
              values: Array(8).fill(32600),
              dashed: true,
              strokeWidth: 1.5,
            },
          ]}
        />
      </div>
    </div>
    <Spot n={1} x={40} y={71} />
    <Leader x1={54} x2={94} y={71} />
    <Spot n={2} x={40} y={105} />
    <Leader x1={54} x2={94} y={105} />
    <Spot n={3} x={40} y={plotY(30000)} />
    <Leader x1={54} x2={100} y={plotY(30000)} />
    <Spot n={4} x={744} y={plotY(44000)} />
    <Leader x1={678} x2={730} y={plotY(44000)} />
    <Spot n={5} x={744} y={plotY(32600)} />
    <Leader x1={678} x2={730} y={plotY(32600)} />
    <Spot n={6} x={744} y={plotY(15000)} />
    <Leader x1={688} x2={730} y={plotY(15000)} />
  </SceneCanvas>
)

const quarters = ['Q1', 'Q2', 'Q3', 'Q4']

const plans = [
  { label: 'Pro', color: 'categorical-1', values: [30, 34, 40, 44] },
  { label: 'Team', color: 'categorical-2', values: [20, 22, 26, 30] },
  { label: 'Starter', color: 'categorical-3', values: [10, 12, 12, 14] },
]

const Region: React.FC<{
  x: number
  y: number
  w: number
  h: number
  children: React.ReactNode
}> = ({ x, y, w, h, children }) => (
  <span className="absolute" style={{ left: x, top: y, width: w, height: h }}>
    {children}
  </span>
)

export const HoverStateScene: React.FC = () => {
  const left = 40
  const top = 48
  const scale = 228 / 100
  const barX = 36 + 94 * 3 + 23
  const base = top + 8 + 228
  const proH = 44 * scale
  const teamH = 30 * scale
  return (
    <SceneCanvas height={340}>
      <ChartLegend
        className="absolute top-[18px] left-[76px]"
        items={plans.map(({ label, color }) => ({ label, color }))}
      />
      <div className="absolute" style={{ left, top, width: 420 }}>
        <StackedColumnChart
          label="Revenue by plan per quarter, with Pro in Q4 hovered"
          categories={quarters}
          series={plans}
          max={100}
          width={420}
          height={260}
          focus={{ series: 0, category: 3, color: 'categorical-1-hovered' }}
        />
      </div>
      <Region x={left + barX} y={base - proH} w={48} h={proH}>
        <Marker
          side="right"
          length={44}
          gap={0}
          label="chart-ds-categorical-1-hovered"
          swatch={swatch('chart-ds-categorical-1-hovered')}
        />
      </Region>
      <Region x={left + barX} y={base - proH - teamH} w={48} h={teamH}>
        <Marker
          side="right"
          length={44}
          gap={0}
          label="opacity 15%"
          swatch={swatch('chart-ds-categorical-2')}
          swatchClassName="opacity-15"
        />
      </Region>
      <div className="absolute top-[150px] left-[214px] flex w-[150px] flex-col gap-1 rounded-md border border-ds-default bg-ds-elevation-surface p-space-sm shadow-ds-elevation-overlay">
        <span className="text-label-sm text-ds-subtle">Q4</span>
        <span className="flex items-center justify-between text-label-sm">
          <span className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-full"
              style={{ background: swatch('chart-ds-categorical-1-hovered') }}
            />
            Pro
          </span>
          $44k
        </span>
      </div>
    </SceneCanvas>
  )
}

const statusData = [
  {
    label: 'Paid',
    value: 128,
    color: 'success',
    icon: (
      <MdCheckCircle
        aria-hidden
        className="size-[18px] text-(--fill-ds-icon-success)"
      />
    ),
  },
  {
    label: 'Pending',
    value: 46,
    color: 'warning',
    icon: (
      <MdSchedule
        aria-hidden
        className="size-[18px] text-(--fill-ds-icon-warning)"
      />
    ),
  },
  {
    label: 'Overdue',
    value: 18,
    color: 'destructive',
    icon: (
      <MdError
        aria-hidden
        className="size-[18px] text-(--fill-ds-icon-destructive)"
      />
    ),
  },
  {
    label: 'Draft',
    value: 30,
    color: 'neutral',
    icon: (
      <MdEdit
        aria-hidden
        className="size-[18px] text-(--fill-ds-icon-subtle)"
      />
    ),
  },
]

export const MeaningfulScene: React.FC = () => {
  const left = 180
  const top = 24
  const plot = 212 / 160
  const paidH = 128 * plot
  const draftH = 30 * plot
  return (
    <SceneCanvas height={320}>
      <div className="absolute" style={{ left, top, width: 420 }}>
        <ColumnChart
          label="Invoices by status. Paid 128, pending 46, overdue 18, draft 30."
          data={statusData}
          max={160}
          width={420}
          height={280}
          showValues
        />
      </div>
      <Region x={left + 59} y={top + 232 - paidH} w={48} h={paidH}>
        <Marker
          side="left"
          length={40}
          gap={8}
          label="chart-ds-success"
          swatch={swatch('chart-ds-success')}
        />
      </Region>
      <Region x={left + 341} y={top + 232 - draftH} w={48} h={draftH}>
        <Marker
          side="right"
          length={40}
          gap={8}
          label="chart-ds-neutral"
          swatch={swatch('chart-ds-neutral')}
        />
      </Region>
    </SceneCanvas>
  )
}

const Card: React.FC<{
  title: string
  children: React.ReactNode
  className?: string
}> = ({ title, children, className }) => (
  <SceneCanvas width={380} height={220} className="rounded-none">
    <div
      className={cn(
        'absolute inset-[16px] flex flex-col gap-space-xs rounded-lg border border-ds-default bg-ds-elevation-surface p-space-md',
        className
      )}
    >
      <span className="text-label-md">{title}</span>
      {children}
    </div>
  </SceneCanvas>
)

const signups = [
  { label: 'Mar', value: 42 },
  { label: 'Apr', value: 48 },
  { label: 'May', value: 45 },
  { label: 'Jun', value: 52 },
  { label: 'Jul', value: 50 },
  { label: 'Aug', value: 74 },
]

export const HighlightDoScene: React.FC = () => (
  <Card title="Sign-ups per month">
    <ColumnChart
      label="Sign-ups per month, August highlighted"
      width={316}
      height={146}
      showValues
      data={signups.map((d, i) => ({
        ...d,
        color: i === signups.length - 1 ? 'violet-bold' : 'neutral',
      }))}
    />
  </Card>
)

export const HighlightDontScene: React.FC = () => (
  <Card title="Sign-ups per month">
    <ColumnChart
      label="Sign-ups per month, every bar a different color"
      width={316}
      height={146}
      showValues
      data={signups.map((d, i) => ({ ...d, color: `categorical-${i + 1}` }))}
    />
  </Card>
)

const sources = [
  { label: 'Search', value: 34, color: 'categorical-1' },
  { label: 'Referral', value: 22, color: 'categorical-2' },
  { label: 'Social', value: 16, color: 'categorical-3' },
  { label: 'Email', value: 12, color: 'categorical-4' },
  { label: 'Other', value: 16, color: 'neutral' },
]

const manySources = [
  ...sources.slice(0, 4),
  ...[
    'Ads',
    'Events',
    'Podcast',
    'Partners',
    'Direct',
    'Docs',
    'Forum',
    'Video',
  ].map((label, i) => ({
    label,
    value: 2,
    color: `categorical-${(i % 8) + 1}`,
  })),
]

const SourceDonut: React.FC<{ data: typeof sources }> = ({ data }) => (
  <div className="flex flex-1 items-center gap-space-lg">
    <DonutChart
      label="Traffic by source"
      data={data}
      size={120}
      thickness={22}
    />
    <ChartLegend
      className="flex-col gap-y-1!"
      items={data.map(({ label, color }) => ({ label, color }))}
    />
  </div>
)

export const OtherDoScene: React.FC = () => (
  <Card title="Traffic by source">
    <SourceDonut data={sources} />
  </Card>
)

export const OtherDontScene: React.FC = () => (
  <Card title="Traffic by source">
    <div className="flex flex-1 items-center gap-space-lg">
      <DonutChart
        label="Traffic by source in twelve slices"
        data={manySources}
        size={120}
        thickness={22}
      />
      <ChartLegend
        className="grid! grid-cols-2 gap-x-space-sm! gap-y-0.5!"
        items={manySources.map(({ label, color }) => ({ label, color }))}
      />
    </div>
  </Card>
)

const planLines = (colors: string[]) => [
  { label: 'Starter', color: colors[0], values: [18, 20, 19, 23, 24, 26] },
  { label: 'Team', color: colors[1], values: [10, 13, 15, 16, 19, 22] },
  { label: 'Pro', color: colors[2], values: [6, 7, 9, 11, 12, 15] },
]

const halfYear = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']

export const StatusMisuseDoScene: React.FC = () => (
  <Card title="Active workspaces by plan">
    <ChartLegend
      items={planLines(['categorical-1', 'categorical-2', 'categorical-3'])}
    />
    <LineChart
      label="Active workspaces by plan"
      categories={halfYear}
      width={316}
      height={118}
      series={planLines(['categorical-1', 'categorical-2', 'categorical-3'])}
    />
  </Card>
)

export const StatusMisuseDontScene: React.FC = () => (
  <Card title="Active workspaces by plan">
    <ChartLegend items={planLines(['destructive', 'warning', 'success'])} />
    <LineChart
      label="Active workspaces by plan in status colors"
      categories={halfYear}
      width={316}
      height={118}
      series={planLines(['destructive', 'warning', 'success'])}
    />
  </Card>
)

export const DirectLabelsDoScene: React.FC = () => (
  <Card title="Active workspaces by plan">
    <LineChart
      label="Active workspaces by plan, labeled at the line ends"
      categories={halfYear}
      width={316}
      height={140}
      endLabels
      series={planLines(['categorical-1', 'categorical-2', 'categorical-3'])}
    />
  </Card>
)

export const DirectLabelsDontScene: React.FC = () => (
  <Card title="Active workspaces by plan">
    <LineChart
      label="Active workspaces by plan in three similar blues"
      categories={halfYear}
      width={316}
      height={118}
      series={planLines(['blue-bold', 'blue-bolder', 'blue-boldest'])}
    />
    <ChartLegend
      items={planLines(['blue-bold', 'blue-bolder', 'blue-boldest'])}
    />
  </Card>
)
