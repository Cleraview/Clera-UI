import React from 'react'
import { Card } from '@clera/ui'
import { cn } from '@clera/ui/utils'

export function ChartCard({
  title,
  value,
  note,
  children,
  className,
}: {
  title: string
  value?: string
  note?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <Card
      padding={null}
      className={cn(
        'flex flex-col border border-ds-default bg-ds-elevation-surface',
        className
      )}
    >
      <Card.Content>
        <div className="flex flex-col gap-space-xs p-space-md">
          <span className="text-ds-label-md text-ds-subtle">{title}</span>
          {value ? (
            <span className="flex items-baseline gap-space-xs text-ds-heading-lg text-ds-default">
              {value}
              {note ? (
                <span className="text-ds-body-sm text-ds-subtle">{note}</span>
              ) : null}
            </span>
          ) : null}
          {children}
        </div>
      </Card.Content>
    </Card>
  )
}

export const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

export function wave(
  length: number,
  base: number,
  swing: number,
  seed = 1,
  drift = 0
) {
  return Array.from({ length }, (_, i) =>
    Math.round(
      base +
        drift * i +
        swing * Math.sin((i + seed) * 0.9) +
        (swing / 2) * Math.cos((i * seed + 1) * 0.5)
    )
  )
}
