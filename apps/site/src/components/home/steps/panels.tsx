'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'
import type React from 'react'
import {
  Avatar,
  Badge,
  Button,
  CodeBlock,
  Skeleton,
  Switch,
  useReducedMotion,
} from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { useInView } from '~/hooks/useInView'

const Bar = dynamic(() => import('@clera/charts').then(mod => mod.Bar), {
  ssr: false,
  loading: () => <Skeleton className="size-full" />,
})

const PANEL =
  'relative h-[22rem] overflow-hidden rounded-2xl bg-ds-primary lg:h-[34rem] bg-[radial-gradient(80%_90%_at_15%_0%,color-mix(in_oklab,var(--chart-ds-categorical-3)_45%,transparent),transparent),radial-gradient(70%_80%_at_100%_100%,color-mix(in_oklab,var(--chart-ds-categorical-1)_35%,transparent),transparent)]'

const WINDOW =
  'absolute rounded-xl border border-ds-default bg-ds-elevation-surface shadow-ds-elevation-overlay'

const INSTALL = [
  { label: 'pnpm', language: 'bash', code: 'pnpm add @clera/ui' },
  { label: 'npm', language: 'bash', code: 'npm install @clera/ui' },
  { label: 'yarn', language: 'bash', code: 'yarn add @clera/ui' },
  { label: 'bun', language: 'bash', code: 'bun add @clera/ui' },
]

const LAYOUT = `import '@clera/ui/styles.css'
import '@clera/ui/styles/satoshi.css'
import { ThemeProvider } from '@clera/ui'

export default function RootLayout({ children }) {
  return <ThemeProvider>{children}</ThemeProvider>
}`

export const InstallPanel: React.FC = () => (
  <div className={PANEL}>
    <div className="mp-anim mp-rise absolute inset-0 flex min-w-0 flex-col justify-center gap-space-md px-space-md sm:px-[6%]">
      <CodeBlock
        items={INSTALL}
        lineNumbers={false}
        className="hidden sm:block"
      />
      <CodeBlock
        title="Terminal"
        language="bash"
        code="pnpm add @clera/ui"
        lineNumbers={false}
        className="sm:hidden"
      />
      <CodeBlock
        title="app/layout.tsx"
        language="tsx"
        code={LAYOUT}
        lineNumbers={false}
        wrap
        className="w-full min-w-0"
      />
    </div>
  </div>
)

const SettingsCard: React.FC<{
  theme: 'light' | 'dark'
  className?: string
}> = ({ theme, className }) => (
  <div
    data-theme={theme}
    className={cn(
      'flex flex-col gap-space-md bg-ds-elevation-surface p-space-lg text-ds-default sm:gap-space-lg sm:p-space-xl',
      className
    )}
  >
    <p className="text-label-sm tracking-[0.12em] text-ds-subtle uppercase">
      {theme}
    </p>
    <div className="flex items-center justify-between gap-space-md">
      <p className="text-heading-md">Notifications</p>
      <Badge variant="success" size="sm" rounded="full">
        Saved
      </Badge>
    </div>
    <div className="flex flex-col gap-space-md">
      <Switch label="Product updates" checked />
      <Switch label="Weekly digest" checked={false} />
      <div className="max-sm:hidden">
        <Switch label="Mentions" checked />
      </div>
    </div>
    <div className="flex gap-space-sm max-sm:hidden">
      <Button size="sm">Save changes</Button>
      <Button size="sm" variant="outlineNeutral">
        Cancel
      </Button>
    </div>
  </div>
)

export const ThemePanel: React.FC = () => (
  <div className={cn(PANEL, 'h-[30rem] sm:h-[22rem]')} aria-hidden inert>
    <div
      className={cn(
        WINDOW,
        'mp-anim mp-rise top-[8%] -right-12 -bottom-12 left-[8%] grid grid-rows-2 overflow-hidden sm:top-[12%] sm:grid-cols-2 sm:grid-rows-1'
      )}
    >
      <SettingsCard theme="light" className="max-sm:pr-16" />
      <SettingsCard theme="dark" className="pr-16" />
    </div>
  </div>
)

const STATS = [
  { label: 'Active', value: '24' },
  { label: 'At risk', value: '3' },
  { label: 'Shipped', value: '128' },
]

const ROWS = [
  {
    name: 'Ada Lovelace',
    project: 'Checkout redesign',
    status: 'On track',
    variant: 'success',
  },
  {
    name: 'Grace Hopper',
    project: 'Billing migration',
    status: 'At risk',
    variant: 'warning',
  },
  {
    name: 'Alan Turing',
    project: 'Search filters',
    status: 'Review',
    variant: 'info',
  },
] as const

const DashboardChart: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, rootMargin: '200px' })
  const reduced = useReducedMotion()
  return (
    <div ref={ref} className="h-32">
      {inView ? (
        <Bar
          categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
          series={[
            {
              name: 'Tasks done',
              variant: 'primary',
              data: [12, 18, 15, 22, 27],
            },
          ]}
          direction="vertical"
          height="100%"
          barRadius={3}
          barWidth={28}
          showLegend={false}
          showValueAxis={false}
          showValues={false}
          gridLines={false}
          showTooltip={false}
          animate={!reduced}
          aria-label="Tasks done per day"
        />
      ) : (
        <Skeleton className="size-full" />
      )}
    </div>
  )
}

export const DashboardPanel: React.FC = () => (
  <div className={PANEL} aria-hidden inert>
    <div
      className={cn(
        WINDOW,
        'mp-anim mp-rise top-[10%] -right-12 -bottom-12 left-[8%] flex flex-col gap-space-md p-space-lg pr-16 sm:gap-space-lg sm:p-space-xl sm:pr-20'
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-heading-lg text-ds-default">Projects</p>
        <Button size="sm">New project</Button>
      </div>
      <div className="grid grid-cols-3 gap-space-md">
        {STATS.map(stat => (
          <div
            key={stat.label}
            className="rounded-lg bg-ds-elevation-surface-sunken p-space-md"
          >
            <p className="text-body-sm text-ds-subtle">{stat.label}</p>
            <p className="mt-1 text-heading-2xl text-ds-default">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <DashboardChart />
      <ul className="flex list-none flex-col divide-y divide-ds-default">
        {ROWS.map(row => (
          <li
            key={row.project}
            className="flex items-center gap-space-md py-space-sm"
          >
            <Avatar name={row.name} size="sm" />
            <span className="flex-1 text-body-md text-ds-default">
              {row.project}
            </span>
            <Badge variant={row.variant} size="sm" rounded="full">
              {row.status}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  </div>
)
