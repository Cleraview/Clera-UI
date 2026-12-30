import React, { useId, useState } from 'react'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import {
  VISION_MATRICES,
  VISION_MODES,
  type VisionMode,
} from '@/pages/foundations/color/_utils/vision'
import { ChartLegend, ColumnChart, LineChart } from './MiniCharts'

const CATEGORICAL = Array.from(
  { length: 8 },
  (_, index) => `categorical-${index + 1}`
)
const PLANS = [
  'Free',
  'Starter',
  'Team',
  'Business',
  'Enterprise',
  'Edu',
  'Nonprofit',
  'Partner',
]
const VALUES = [42, 64, 58, 80, 36, 50, 28, 46]

export interface VisionPreviewProps {
  className?: string
}

export const VisionPreview: React.FC<VisionPreviewProps> = ({ className }) => {
  const id = useId().replace(/:/g, '')
  const [mode, setMode] = useState<VisionMode>('none')
  const active = VISION_MODES.find(item => item.mode === mode)
  const filter = mode === 'none' ? undefined : `url(#${id}-${mode})`
  return (
    <div
      className={cn(
        'not-prose flex flex-col gap-space-md rounded-xl border border-ds-default bg-ds-elevation-surface p-space-lg',
        className
      )}
    >
      <svg aria-hidden width={0} height={0} className="absolute">
        <defs>
          {Object.entries(VISION_MATRICES).map(([name, matrix]) => (
            <filter
              key={name}
              id={`${id}-${name}`}
              colorInterpolationFilters="linearRGB"
            >
              <feColorMatrix type="matrix" values={matrix.join(' ')} />
            </filter>
          ))}
        </defs>
      </svg>
      <div
        role="group"
        aria-label="Color vision"
        className="flex flex-wrap gap-space-xs"
      >
        {VISION_MODES.map(item => (
          <Button
            key={item.mode}
            size="sm"
            variant={item.mode === mode ? 'primary' : 'outlineLight'}
            aria-pressed={item.mode === mode}
            onClick={() => setMode(item.mode)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      <p role="status" className="m-0! text-ds-body-sm text-ds-subtle">
        {active?.note}
      </p>
      <div style={{ filter }} className="grid gap-space-lg md:grid-cols-2">
        <figure className="m-0! flex flex-col gap-space-sm">
          <figcaption className="text-ds-label-md text-ds-default">
            Seats by plan
          </figcaption>
          <ColumnChart
            label="Seats by plan, one bar per categorical color"
            data={PLANS.map((plan, index) => ({
              label: plan.slice(0, 3),
              value: VALUES[index],
              color: CATEGORICAL[index],
            }))}
            height={180}
          />
        </figure>
        <figure className="m-0! flex flex-col gap-space-sm">
          <figcaption className="text-ds-label-md text-ds-default">
            Invoices by status
          </figcaption>
          <LineChart
            label="Paid, pending and overdue invoices over six months"
            categories={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']}
            series={[
              {
                label: 'Paid',
                color: 'success',
                values: [40, 46, 44, 52, 58, 64],
              },
              {
                label: 'Pending',
                color: 'warning',
                values: [22, 26, 20, 24, 21, 18],
              },
              {
                label: 'Overdue',
                color: 'destructive',
                values: [10, 14, 18, 12, 9, 7],
                dashed: true,
              },
            ]}
            height={180}
          />
          <ChartLegend
            items={[
              { label: 'Paid', color: 'success' },
              { label: 'Pending', color: 'warning' },
              { label: 'Overdue', color: 'destructive', dashed: true },
            ]}
          />
        </figure>
      </div>
    </div>
  )
}

VisionPreview.displayName = 'VisionPreview'
