'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'
import type React from 'react'
import { Skeleton, useInView, useReducedMotion } from '@clera/ui'

const Bar = dynamic(() => import('@clera/charts').then(mod => mod.Bar), {
  ssr: false,
  loading: () => <Skeleton className="size-full" />,
})

const STATUSES = [
  {
    name: 'Blocked',
    variant: 'destructive',
    swatch: 'bg-ds-destructive-bold',
    total: 7,
    data: [2, 3, 1, 1, 0],
  },
  {
    name: 'At risk',
    variant: 'warning',
    swatch: 'bg-ds-warning-bold',
    total: 29,
    data: [10, 8, 6, 3, 2],
  },
  {
    name: 'On track',
    variant: 'success',
    swatch: 'bg-ds-success-bold',
    total: 40,
    data: [4, 6, 8, 10, 12],
  },
  {
    name: 'Paused',
    variant: 'neutral',
    swatch: 'bg-ds-neutral-bold',
    total: 32,
    data: [6, 5, 7, 6, 8],
  },
] as const

const SUM = STATUSES.reduce((sum, status) => sum + status.total, 0)

export const ColorPreview: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, rootMargin: '200px' })
  const reduced = useReducedMotion()

  return (
    <div
      ref={ref}
      className="absolute inset-0 flex flex-col gap-space-md pr-space-lg pb-space-md"
    >
      <div className="flex h-1.5 overflow-hidden rounded-full">
        {STATUSES.map(status => (
          <span
            key={status.name}
            className={status.swatch}
            style={{ width: `${(status.total / SUM) * 100}%` }}
          />
        ))}
      </div>
      <ul className="flex list-none flex-col gap-1">
        {STATUSES.map(status => (
          <li
            key={status.name}
            className="flex items-center gap-space-xs text-ds-body-sm text-ds-default"
          >
            <span className={`size-3 rounded-xs ${status.swatch}`} />
            <span className="flex-1">{status.name}</span>
            <span className="tabular-nums">{status.total}</span>
          </li>
        ))}
      </ul>
      <div className="min-h-0 flex-1">
        {inView ? (
          <Bar
            categories={['Jan', 'Feb', 'Mar', 'Apr', 'May']}
            series={STATUSES.map(status => ({
              name: status.name,
              variant: status.variant,
              data: [...status.data],
              stack: 'status',
            }))}
            stacked
            direction="vertical"
            height="100%"
            barRadius={2}
            showLegend={false}
            showValueAxis={false}
            showValues={false}
            gridLines={false}
            showTooltip={false}
            animate={!reduced}
            aria-label="Stacked bar chart of project status by month"
          />
        ) : (
          <Skeleton className="size-full" />
        )}
      </div>
    </div>
  )
}
