import React from 'react'
import { FiPlus } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { Skeleton } from '@ui/components/skeleton'
import { cn } from '@ui/utils/tailwind'
import { DoTile, Marker, SceneCanvas } from './Annotate'

const redline = 'bg-(--chart-ds-magenta-bold)/25'
const gapline = 'bg-(--chart-ds-blue-bold)/25'

const Space: React.FC<{
  className?: string
  style?: React.CSSProperties
  label?: string
  side?: 'left' | 'right' | 'top' | 'bottom'
  length?: number
}> = ({ className, style, label, side = 'right', length = 40 }) => (
  <span className={cn('absolute', redline, className)} style={style}>
    {label ? (
      <Marker side={side} length={length} gap={0} label={label} />
    ) : null}
  </span>
)

export const SpacingOverviewScene: React.FC = () => (
  <SceneCanvas height={320}>
    <div className="absolute top-[40px] left-[240px] w-[300px] rounded-lg border border-ds-default bg-ds-elevation-surface">
      <Space
        className="inset-x-0 top-0 h-5"
        label="p-space-md · 20px"
        side="right"
        length={60}
      />
      <Space className="inset-y-0 left-0 w-5" />
      <Space className="inset-y-0 right-0 w-5" />
      <Space className="inset-x-0 bottom-0 h-5" />
      <div className="flex flex-col p-space-md">
        <span className="text-ds-heading-sm">Upgrade to Business</span>
        <span className="relative block h-1">
          <Space
            className="inset-0"
            label="gap-space-xs · 4px"
            side="left"
            length={60}
          />
        </span>
        <span className="text-ds-body-md text-ds-subtle">
          Unlimited reports and audit logs for every workspace.
        </span>
        <span className="relative block h-5">
          <Space
            className="inset-0"
            label="gap-space-md · 20px"
            side="left"
            length={60}
          />
        </span>
        <div className="flex gap-space-sm">
          <Button size="sm">Upgrade</Button>
          <span className="relative w-3">
            <Space
              className="inset-0"
              label="gap-space-sm · 12px"
              side="bottom"
              length={56}
            />
          </span>
          <Button size="sm" variant="outlineLight">
            Compare plans
          </Button>
        </div>
      </div>
    </div>
  </SceneCanvas>
)

const scale = [
  ['xs', 4],
  ['sm', 12],
  ['md', 20],
  ['lg', 28],
  ['xl', 36],
  ['2xl', 44],
  ['3xl', 52],
  ['4xl', 60],
] as const

export const SpacingScaleScene: React.FC = () => (
  <SceneCanvas height={220}>
    <div className="absolute inset-x-[60px] top-[40px] flex items-end justify-between">
      {scale.map(([step, px]) => (
        <div key={step} className="flex flex-col items-center gap-space-sm">
          <span
            className={cn('block', redline)}
            style={{ width: px, height: px }}
          />
          <span className="text-ds-label-md">{step}</span>
          <span className="font-mono text-[11px] text-ds-subtle">{px}px</span>
        </div>
      ))}
    </div>
  </SceneCanvas>
)

const Gap: React.FC<{
  size: number
  axis?: 'x' | 'y'
  label?: string
  side?: 'left' | 'right' | 'top' | 'bottom'
  length?: number
  tone?: string
}> = ({ size, axis = 'y', label, side = 'right', length = 24, tone }) => (
  <span
    className="relative block shrink-0 self-stretch"
    style={axis === 'y' ? { height: size } : { width: size }}
  >
    <Space
      className={cn('inset-0', tone)}
      label={label}
      side={side}
      length={length}
    />
  </span>
)

export const ComponentSpacingScene: React.FC = () => (
  <SceneCanvas height={280}>
    <div className="absolute top-[60px] left-[250px] flex flex-col items-start gap-space-2xl">
      <span className="relative flex h-12 items-center rounded-lg bg-ds-primary-bold px-[18px] text-[21px] font-bold text-ds-inverse">
        <Space
          className="inset-y-0 left-0 w-[18px]"
          label="px-3 · 12px"
          side="left"
          length={48}
        />
        <FiPlus aria-hidden className="size-6" />
        <Gap size={12} axis="x" label="gap-2 · 8px" side="top" length={24} />
        New report
        <Space className="inset-y-0 right-0 w-[18px]" />
      </span>
      <div className="relative w-[300px] rounded-lg border border-ds-default bg-ds-elevation-surface">
        <Space
          className="inset-y-0 left-0 w-3"
          label="p-space-sm · 12px"
          side="left"
          length={48}
        />
        <div className="flex items-center p-space-sm">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ds-accent-violet-subtler text-ds-label-sm">
            AO
          </span>
          <Gap
            size={12}
            axis="x"
            label="gap-space-sm · 12px"
            side="bottom"
            length={20}
          />
          <span className="flex flex-col">
            <span className="text-ds-label-md">Ana Ortiz</span>
            <span className="text-ds-body-sm text-ds-subtle">Admin</span>
          </span>
        </div>
      </div>
    </div>
  </SceneCanvas>
)

const bone = 'animate-none bg-ds-skeleton'

export const LayoutScene: React.FC = () => (
  <SceneCanvas height={380}>
    <div className="absolute top-[24px] bottom-[24px] left-[24px] flex w-[580px] rounded-lg border border-ds-default bg-ds-elevation-surface">
      <div className="flex w-[160px] flex-col gap-1 rounded-l-lg border-r border-ds-default bg-ds-elevation-surface-sunken p-space-sm">
        {[72, 64, 80, 56, 68].map((width, index) => (
          <span
            key={width}
            className={cn(
              'flex h-8 items-center gap-space-sm rounded-md px-space-sm',
              index === 1 && 'bg-ds-selected'
            )}
          >
            <Skeleton className={cn(bone, 'size-4')} rounded="sm" />
            <Skeleton className={cn(bone, 'h-2.5')} style={{ width }} />
          </span>
        ))}
      </div>
      <div className="relative flex flex-1 flex-col">
        <Space
          className="inset-x-0 top-0 h-7"
          label="p-space-lg · 28px"
          side="right"
          length={24}
        />
        <Space className="inset-y-0 left-0 w-7" />
        <div className="flex flex-col p-7">
          <Skeleton className={cn(bone, 'h-5 w-[140px]')} />
          <span className="block h-2" />
          <Skeleton className={cn(bone, 'h-3 w-[300px]')} />
          <Gap size={36} label="space-xl · 36px" length={52} />
          <div className="flex">
            {[0, 1, 2].map(index => (
              <React.Fragment key={index}>
                {index > 0 ? (
                  <Gap
                    size={20}
                    axis="x"
                    label={index === 1 ? 'gap-space-md · 20px' : undefined}
                    side="bottom"
                    length={110}
                  />
                ) : null}
                <div className="flex h-20 flex-1 flex-col justify-between rounded-lg border border-ds-default p-space-sm">
                  <Skeleton className={cn(bone, 'h-2.5 w-12')} />
                  <Skeleton className={cn(bone, 'h-5 w-20')} />
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  </SceneCanvas>
)

const fields = [
  ['Card number', '4242 4242 4242 4242'],
  ['Name on card', 'Ana Ortiz'],
]

const Form: React.FC<{ grouped: boolean }> = ({ grouped }) => (
  <div className="flex w-[220px] flex-col">
    {fields.map(([label, value], index) => (
      <React.Fragment key={label}>
        {index > 0 ? (
          <Gap
            size={grouped ? 20 : 10}
            label={grouped ? '20px' : '10px'}
            length={16}
          />
        ) : null}
        <span className="text-ds-label-sm text-ds-subtle">{label}</span>
        <Gap
          size={grouped ? 4 : 10}
          label={grouped ? '4px' : '10px'}
          length={16}
        />
        <span className="flex h-8 items-center rounded-md border border-ds-input bg-ds-input px-space-sm text-ds-body-sm">
          {value}
        </span>
      </React.Fragment>
    ))}
  </div>
)

export const ProximityDoScene: React.FC = () => (
  <DoTile className="justify-start pl-[40px]">
    <Form grouped />
  </DoTile>
)

export const ProximityDontScene: React.FC = () => (
  <DoTile className="justify-start pl-[40px]">
    <Form grouped={false} />
  </DoTile>
)

const Legend: React.FC<{ padding: string; gap: string }> = ({
  padding,
  gap,
}) => (
  <div className="flex items-center justify-center gap-space-md text-ds-label-sm">
    <span className="flex items-center gap-1.5">
      <span className={cn('size-3 rounded-xs', redline)} />
      Padding {padding}
    </span>
    <span className="flex items-center gap-1.5">
      <span className={cn('size-3 rounded-xs', gapline)} />
      Gap {gap}
    </span>
  </div>
)

const Card: React.FC<{ onScale: boolean }> = ({ onScale }) => {
  const [top, right, bottom, left] = onScale
    ? [20, 20, 20, 20]
    : [9, 22, 15, 13]
  const gaps = onScale ? [12, 12] : [7, 12]
  return (
    <div className="flex flex-col gap-space-sm">
      <div
        className="relative flex w-[230px] flex-col rounded-lg border border-ds-default bg-ds-elevation-surface"
        style={{ padding: `${top}px ${right}px ${bottom}px ${left}px` }}
      >
        <Space className="inset-x-0 top-0" style={{ height: top }} />
        <Space className="inset-x-0 bottom-0" style={{ height: bottom }} />
        <Space
          className="left-0"
          style={{ top, bottom, width: left }}
          label={onScale ? undefined : `${left}px`}
          side="left"
          length={16}
        />
        <Space
          className="right-0"
          style={{ top, bottom, width: right }}
          label={onScale ? undefined : `${right}px`}
          side="right"
          length={16}
        />
        <span className="text-ds-heading-sm">Invite your team</span>
        <Gap size={gaps[0]} tone={gapline} />
        <span className="text-ds-body-sm text-ds-subtle">
          Members can view and share every report.
        </span>
        <Gap size={gaps[1]} tone={gapline} />
        <span className="self-start">
          <Button size="sm">Invite</Button>
        </span>
      </div>
      <Legend
        padding={onScale ? '20px' : '9, 22, 15, 13px'}
        gap={onScale ? '12px' : '7px, 12px'}
      />
    </div>
  )
}

export const OnScaleDoScene: React.FC = () => (
  <DoTile>
    <Card onScale />
  </DoTile>
)

export const OnScaleDontScene: React.FC = () => (
  <DoTile>
    <Card onScale={false} />
  </DoTile>
)
