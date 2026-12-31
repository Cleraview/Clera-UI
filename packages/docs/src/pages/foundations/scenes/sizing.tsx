import React from 'react'
import { FiDownload, FiFilter, FiPlus, FiTrash2 } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { Input } from '@ui/components/form/input'
import { cn } from '@ui/utils/tailwind'
import { Anchor, DoTile, Marker, SceneCanvas, TokenPill } from './Annotate'

const pad = 'bg-(--chart-ds-magenta-bold)/20'
const line = 'bg-(--chart-ds-blue-bold)/20'

export const ControlAnatomyScene: React.FC = () => (
  <SceneCanvas height={300}>
    <div className="absolute top-[54px] left-[300px] flex w-[180px] flex-col overflow-hidden rounded-[18px] border-[3px] border-(--background-color-ds-primary-bold-pressed) bg-ds-primary-bold text-ds-inverse">
      <div className={cn('relative h-[15px]', pad)}>
        <Marker side="left" length={60} gap={6} label="py-1.25 · 5px" />
      </div>
      <div
        className={cn(
          'relative flex h-[60px] items-center justify-center gap-3 text-[42px] leading-none font-bold',
          line
        )}
      >
        <FiPlus aria-hidden className="size-12" />
        New
        <Marker
          side="right"
          length={60}
          gap={6}
          label="text-ds-label-md · 20px line"
        />
      </div>
      <div className={cn('relative h-[15px]', pad)}>
        <Marker side="left" length={60} gap={6} label="py-1.25 · 5px" />
      </div>
    </div>
    <div className="absolute top-[176px] left-[300px] flex w-[180px] justify-center">
      <TokenPill>1px border + 5 + 20 + 5 + 1px = 32px</TokenPill>
    </div>
    <div className="absolute top-[226px] left-0 flex w-full justify-center gap-space-sm">
      <Button size="md" icon={<FiPlus aria-hidden />}>
        New
      </Button>
      <span className="self-center text-ds-body-sm text-ds-subtle">
        Actual size
      </span>
    </div>
  </SceneCanvas>
)

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const heights = ['24', '28', '32', '40', '48']

export const SizeRowScene: React.FC = () => (
  <SceneCanvas height={220}>
    <div className="absolute inset-x-[60px] top-[50px] flex items-end justify-between">
      {sizes.map((size, index) => (
        <div key={size} className="flex flex-col items-center gap-space-sm">
          <Button size={size}>Export</Button>
          <span className="text-ds-label-md">{size}</span>
          <span className="font-mono text-[11px] text-ds-subtle">
            {heights[index]}px
          </span>
        </div>
      ))}
    </div>
  </SceneCanvas>
)

export const IconSizesScene: React.FC = () => (
  <SceneCanvas height={240}>
    <div className="absolute inset-x-[80px] top-[56px] flex items-start justify-between">
      {(['sm', 'md', 'lg'] as const).map((size, index) => (
        <div key={size} className="flex flex-col items-center gap-space-md">
          <Anchor>
            <Button
              size={size}
              variant="outlineLight"
              icon={<FiDownload aria-hidden />}
            >
              Download
            </Button>
          </Anchor>
          <TokenPill>{['size-3.5', 'size-4', 'size-4.5'][index]}</TokenPill>
          <span className="text-ds-body-sm text-ds-subtle">
            {
              [
                '14px icon, 12px text',
                '16px icon, 14px text',
                '18px icon, 16px text',
              ][index]
            }
          </span>
        </div>
      ))}
    </div>
  </SceneCanvas>
)

const target =
  'absolute rounded-md border border-dashed border-(--fill-ds-icon-discovery) bg-(--fill-ds-icon-discovery)/10'

export const TargetSizeScene: React.FC = () => (
  <SceneCanvas height={280}>
    <div className="absolute top-[56px] left-[190px] flex w-[400px] flex-col gap-space-md rounded-lg border border-ds-default bg-ds-elevation-surface p-space-md">
      <label className="relative flex items-center gap-space-sm text-ds-body-md">
        <span className="size-4 rounded-sm border border-ds-input bg-ds-input" />
        Email me when an invoice is paid
        <span className={cn(target, '-inset-x-1 -inset-y-1')} />
        <Marker side="left" length={40} gap={10} label="Label is clickable" />
      </label>
      <div className="flex items-center justify-between border-t border-ds-default pt-space-sm">
        <span className="text-ds-body-md">Seats</span>
        <span className="flex items-center gap-2">
          {[FiFilter, FiTrash2].map((Icon, index) => (
            <span
              key={index}
              className="relative inline-flex size-6 items-center justify-center text-(--fill-ds-icon-subtle)"
            >
              <Icon aria-hidden className="size-4" />
              <span className={cn(target, 'inset-0')} />
              {index === 1 ? (
                <Marker side="right" length={40} gap={10} label="24 × 24" />
              ) : null}
            </span>
          ))}
        </span>
      </div>
    </div>
  </SceneCanvas>
)

const people = [
  ['Ana Ortiz', 'Admin'],
  ['Ben Okafor', 'Editor'],
  ['Chen Wu', 'Viewer'],
]

const DenseTable: React.FC<{ dense: boolean; title: string }> = ({
  dense,
  title,
}) => (
  <div className="flex flex-col gap-space-sm">
    <TokenPill className="self-start">{title}</TokenPill>
    <div className="w-[300px] rounded-lg border border-ds-default bg-ds-elevation-surface">
      {people.map(([name, role], index) => (
        <div
          key={name}
          className={cn(
            'flex items-center justify-between px-space-sm',
            dense ? 'h-8 text-ds-body-sm' : 'h-12 text-ds-body-md',
            index < people.length - 1 && 'border-b border-ds-default'
          )}
        >
          <span>{name}</span>
          <Button size={dense ? 'xs' : 'sm'} variant="outlineLight">
            {role}
          </Button>
        </div>
      ))}
    </div>
  </div>
)

export const DensityScene: React.FC = () => (
  <SceneCanvas height={280}>
    <div className="absolute inset-x-0 top-[40px] flex justify-center gap-space-xl">
      <DenseTable dense title="Compact · sm" />
      <DenseTable dense={false} title="Default · md" />
    </div>
  </SceneCanvas>
)

const FilterBar: React.FC<{ matched: boolean }> = ({ matched }) => (
  <div className="flex w-full items-center gap-space-xs">
    <div className="flex-1">
      <Input label="Search" inputSize={matched ? 'md' : 'sm'} fullWidth />
    </div>
    <Button
      size={matched ? 'md' : 'lg'}
      variant="outlineLight"
      icon={<FiFilter aria-hidden />}
    >
      Filter
    </Button>
    <Button size={matched ? 'md' : 'xs'}>Export</Button>
  </div>
)

export const MatchedSizesDoScene: React.FC = () => (
  <DoTile className="px-space-xl">
    <FilterBar matched />
  </DoTile>
)

export const MatchedSizesDontScene: React.FC = () => (
  <DoTile className="px-space-xl">
    <FilterBar matched={false} />
  </DoTile>
)
