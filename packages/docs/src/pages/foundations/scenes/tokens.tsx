import React from 'react'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import { Marker, SceneCanvas, StepBadge } from './Annotate'

export const TokensOverviewScene: React.FC = () => (
  <SceneCanvas height={380}>
    <div className="absolute top-[64px] left-[330px] w-[400px] rounded-lg bg-ds-elevation-surface-raised shadow-ds-elevation-raised">
      <Marker side="left" y="86%" label="bg-ds-elevation-surface-raised" />
      <div className="relative h-[28px] border-b border-dashed border-ds-discovery bg-ds-discovery">
        <Marker side="top" x="60%" length={24} label="p-space-lg" />
      </div>
      <div className="flex flex-col gap-space-sm px-[28px] pb-[28px]">
        <h3 className="relative m-0 self-start text-ds-heading-md text-ds-default">
          Invite your team
          <Marker side="left" length={36} label="text-ds-heading-md" />
        </h3>
        <p className="relative m-0 text-ds-body-md text-ds-subtle">
          Teammates on your plan can view dashboards and share reports.
          <Marker side="left" length={36} label="text-ds-subtle" />
        </p>
        <div className="mt-space-sm flex gap-space-sm">
          <span className="relative inline-flex">
            <Button variant="primary" size="md" tabIndex={-1}>
              Send invites
            </Button>
            <Marker side="bottom" length={40} label="bg-ds-primary-bold" />
          </span>
          <Button variant="ghost" size="md" tabIndex={-1}>
            Later
          </Button>
        </div>
      </div>
      <Marker
        side="bottom"
        x="72%"
        length={60}
        label="shadow-ds-elevation-raised"
      />
    </div>
  </SceneCanvas>
)

const anatomy = [
  { part: 'bg', step: 1 },
  { part: 'ds', step: 2 },
  { part: 'info', step: 3 },
  { part: 'bold', step: 4 },
  { part: 'pressed', step: 5 },
]

export const TokenAnatomyScene: React.FC = () => (
  <SceneCanvas
    height={260}
    className="flex items-start justify-center pt-[64px]"
  >
    <div className="flex items-center rounded-lg bg-ds-info-pressed px-3 py-2.5 font-mono text-[24px] leading-9 text-ds-default">
      {anatomy.map(({ part, step }, index) => (
        <React.Fragment key={part}>
          {index > 0 ? <span className="px-0.5">-</span> : null}
          <span className="relative rounded-sm bg-ds-info px-1">
            {part}
            <Marker
              side="bottom"
              y="calc(100% + 18px)"
              length={44}
              end={<StepBadge>{step}</StepBadge>}
            />
          </span>
        </React.Fragment>
      ))}
    </div>
  </SceneCanvas>
)

const ThemeHalf: React.FC<{ theme: 'light' | 'dark'; label: string }> = ({
  theme,
  label,
}) => (
  <div
    data-theme={theme}
    className={cn(
      'relative flex h-full flex-1 flex-col items-center bg-ds-elevation-surface-sunken pt-[52px] text-ds-default',
      theme === 'dark' && 'dark'
    )}
  >
    <span className="absolute top-space-md left-space-md text-ds-label-md font-semibold text-ds-subtle">
      {label}
    </span>
    <div className="flex w-[300px] items-center justify-between gap-space-sm rounded-lg bg-ds-elevation-surface-raised p-space-md shadow-ds-elevation-raised">
      <span className="text-ds-body-md font-medium">Ready to publish?</span>
      <span className="relative inline-flex">
        <Button variant="primary" size="md" tabIndex={-1}>
          Publish
        </Button>
        <Marker
          side="bottom"
          length={56}
          label="bg-ds-primary-bold"
          swatch="var(--background-color-ds-primary-bold)"
        />
      </span>
    </div>
  </div>
)

export const TokenThemesScene: React.FC = () => (
  <SceneCanvas height={260} className="flex">
    <ThemeHalf theme="light" label="Light" />
    <ThemeHalf theme="dark" label="Dark" />
  </SceneCanvas>
)
