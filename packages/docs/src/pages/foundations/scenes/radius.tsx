import React from 'react'
import { FiPlus, FiSettings, FiX } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { Anchor, DoTile, Marker, SceneCanvas } from './Annotate'
import { radiusOf } from '@/pages/foundations/scenes/_utils/radiusOf'

export const RadiusOverviewScene: React.FC = () => (
  <SceneCanvas height={320}>
    <div
      className="absolute top-[40px] left-[230px] flex w-[320px] flex-col gap-space-md bg-ds-elevation-surface p-space-lg shadow-ds-elevation-raised"
      style={radiusOf('lg')}
    >
      <Marker side="left" y="32px" length={40} gap={0} label="rounded-ds-lg" />
      <div className="flex items-center gap-space-sm">
        <Anchor>
          <span
            className="inline-flex size-10 items-center justify-center bg-ds-accent-violet-subtler text-ds-label-md text-ds-accent-violet-bolder"
            style={radiusOf('full')}
          >
            NW
          </span>
          <Marker side="bottom" length={150} gap={4} label="rounded-ds-full" />
        </Anchor>
        <span className="flex flex-col">
          <span className="text-ds-heading-sm">Northwind</span>
          <span className="text-ds-body-sm text-ds-subtle">Team plan</span>
        </span>
        <Anchor className="ml-auto">
          <span
            className="inline-flex h-6 items-center bg-ds-success px-2 text-ds-label-sm text-ds-success"
            style={radiusOf('sm')}
          >
            Active
          </span>
          <Marker side="right" length={60} gap={4} label="rounded-ds-sm" />
        </Anchor>
      </div>
      <div className="flex justify-end">
        <Anchor>
          <span
            className="inline-flex h-8 items-center bg-ds-primary-bold px-3 text-ds-label-md font-bold text-ds-inverse"
            style={radiusOf('md')}
          >
            Manage plan
          </span>
          <Marker side="right" length={60} gap={4} label="rounded-ds-md" />
        </Anchor>
      </div>
    </div>
  </SceneCanvas>
)

const steps = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full']
const px = ['0', '2', '4', '6', '8', '12', '16', '9999']

export const RadiusScaleScene: React.FC = () => (
  <SceneCanvas height={220}>
    <div className="absolute inset-x-[40px] top-[44px] grid grid-cols-8 gap-space-sm">
      {steps.map((step, index) => (
        <div key={step} className="flex flex-col items-center gap-space-sm">
          <span
            className="block size-[64px] border-t-2 border-l-2 border-ds-bold bg-ds-elevation-surface"
            style={radiusOf(step)}
          />
          <span className="text-ds-label-md">{step}</span>
          <span className="font-mono text-[11px] text-ds-subtle">
            {px[index]}px
          </span>
        </div>
      ))}
    </div>
  </SceneCanvas>
)

const Segmented: React.FC<{ nested: boolean; wide?: boolean }> = ({
  nested,
  wide,
}) => (
  <span
    className={cn('flex gap-1 bg-ds-neutral', wide ? 'p-2' : 'p-1')}
    style={radiusOf(wide ? '2xl' : 'xl')}
  >
    {['Monthly', 'Yearly'].map((label, index) => (
      <span
        key={label}
        className={cn(
          'inline-flex h-8 items-center px-space-sm text-ds-label-md',
          index === 0 && 'bg-ds-elevation-surface shadow-ds-elevation-raised'
        )}
        style={nested ? radiusOf('lg') : radiusOf(wide ? '2xl' : 'xl')}
      >
        {label}
      </span>
    ))}
  </span>
)

export const NestedRadiusScene: React.FC = () => (
  <SceneCanvas height={260}>
    <div className="absolute top-[70px] left-[260px] flex flex-col items-center gap-space-lg">
      <div className="relative scale-[2] origin-top">
        <Segmented nested />
      </div>
    </div>
    <div className="absolute bottom-[32px] left-0 flex w-full justify-center gap-space-sm">
      <span className="rounded-md bg-ds-neutral px-2.5 py-1 font-mono text-[13px]">
        outer 12px
      </span>
      <span className="rounded-md bg-ds-neutral px-2.5 py-1 font-mono text-[13px]">
        =
      </span>
      <span className="rounded-md bg-ds-neutral px-2.5 py-1 font-mono text-[13px]">
        inner 8px
      </span>
      <span className="rounded-md bg-ds-neutral px-2.5 py-1 font-mono text-[13px]">
        +
      </span>
      <span className="rounded-md bg-ds-neutral px-2.5 py-1 font-mono text-[13px]">
        padding 4px
      </span>
    </div>
  </SceneCanvas>
)

export const ShapesScene: React.FC = () => (
  <SceneCanvas height={240}>
    <div className="absolute inset-x-[60px] top-[60px] grid grid-cols-4 gap-space-lg">
      <div className="flex flex-col items-center gap-space-md">
        <span className="flex h-12 items-center gap-1">
          {['Finance', 'Q3'].map(tag => (
            <span
              key={tag}
              className="inline-flex h-6 items-center bg-ds-accent-blue-subtler px-2.5 text-ds-label-sm text-ds-accent-blue-bolder"
              style={radiusOf('full')}
            >
              {tag}
            </span>
          ))}
        </span>
        <span className="text-ds-label-md">Pill</span>
        <span className="text-center text-ds-body-sm text-ds-subtle">
          Badges and filters
        </span>
      </div>
      <div className="flex flex-col items-center gap-space-md">
        <span className="flex h-12 items-center -space-x-2">
          {['AO', 'BO', 'CW'].map((initials, index) => (
            <span
              key={initials}
              className={cn(
                'inline-flex size-10 items-center justify-center border-2 border-(--background-color-ds-elevation-surface-sunken) text-ds-label-sm',
                [
                  'bg-ds-accent-violet-subtler',
                  'bg-ds-accent-teal-subtler',
                  'bg-ds-accent-orange-subtler',
                ][index]
              )}
              style={radiusOf('full')}
            >
              {initials}
            </span>
          ))}
        </span>
        <span className="text-ds-label-md">Circle</span>
        <span className="text-center text-ds-body-sm text-ds-subtle">
          Avatars and status dots
        </span>
      </div>
      <div className="flex flex-col items-center gap-space-md">
        <span className="flex h-12 items-center gap-space-xs">
          {[FiPlus, FiSettings, FiX].map((Icon, index) => (
            <span
              key={index}
              className="inline-flex size-8 items-center justify-center bg-ds-neutral"
              style={radiusOf('md')}
            >
              <Icon aria-hidden className="size-4" />
            </span>
          ))}
        </span>
        <span className="text-ds-label-md">Rounded square</span>
        <span className="text-center text-ds-body-sm text-ds-subtle">
          Icon buttons in toolbars
        </span>
      </div>
      <div className="flex flex-col items-center gap-space-md">
        <span className="flex h-12 items-center">
          <span
            className="flex h-6 w-11 items-center bg-ds-primary-bold p-0.5"
            style={radiusOf('full')}
          >
            <span
              className="ml-auto size-5 bg-ds-elevation-surface"
              style={radiusOf('full')}
            />
          </span>
        </span>
        <span className="text-ds-label-md">Track</span>
        <span className="text-center text-ds-body-sm text-ds-subtle">
          Switches and progress
        </span>
      </div>
    </div>
  </SceneCanvas>
)

const Group: React.FC<{ mixed: boolean }> = ({ mixed }) => (
  <div className="flex items-center gap-space-xs">
    <span
      className="inline-flex h-9 w-[150px] items-center border border-ds-input bg-ds-input px-space-sm text-ds-body-md"
      style={radiusOf(mixed ? 'none' : 'md')}
    >
      Search reports
    </span>
    <span
      className="inline-flex h-9 items-center border border-ds-input bg-ds-input px-space-sm text-ds-body-md"
      style={radiusOf(mixed ? 'xl' : 'md')}
    >
      This month
    </span>
    <span
      className="inline-flex h-9 items-center bg-ds-primary-bold px-3 text-ds-label-md font-bold text-ds-inverse"
      style={radiusOf(mixed ? 'full' : 'md')}
    >
      Export
    </span>
  </div>
)

export const ConsistentRadiusDoScene: React.FC = () => (
  <DoTile>
    <Group mixed={false} />
  </DoTile>
)

export const ConsistentRadiusDontScene: React.FC = () => (
  <DoTile>
    <Group mixed />
  </DoTile>
)

export const NestedRadiusDoScene: React.FC = () => (
  <DoTile>
    <div className="scale-150">
      <Segmented nested wide />
    </div>
  </DoTile>
)

export const NestedRadiusDontScene: React.FC = () => (
  <DoTile>
    <div className="scale-150">
      <Segmented nested={false} wide />
    </div>
  </DoTile>
)
