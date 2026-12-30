import React from 'react'
import { FiDownload, FiFileText, FiLink, FiMove, FiX } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import { DoTile, Marker, Num, SceneCanvas, TokenPill } from './Annotate'

const levels = [
  {
    level: 'Level -1',
    token: 'surface-sunken',
    className: 'bg-ds-elevation-surface-sunken border border-ds-default',
  },
  {
    level: 'Level 0',
    token: 'surface',
    className: 'bg-ds-elevation-surface border border-ds-default',
  },
  {
    level: 'Level 1',
    token: 'surface-raised',
    className: 'bg-ds-elevation-surface-raised shadow-ds-elevation-raised',
  },
  {
    level: 'Level 2',
    token: 'surface + overlay shadow',
    className:
      'border border-ds-default bg-ds-elevation-surface shadow-ds-elevation-overlay',
  },
]

const Levels: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => (
  <SceneCanvas height={280} theme={theme} className="bg-ds-elevation-surface">
    <div className="absolute inset-x-[40px] top-[48px] grid grid-cols-4 gap-space-lg">
      {levels.map(({ level, token, className }) => (
        <div key={level} className="flex flex-col items-center gap-space-sm">
          <div
            className={cn(
              'flex h-[120px] w-full flex-col justify-end rounded-lg p-space-sm',
              className
            )}
          >
            <span className="text-ds-label-sm text-ds-subtle">{level}</span>
          </div>
          <TokenPill className="text-[12px]">{token}</TokenPill>
        </div>
      ))}
    </div>
  </SceneCanvas>
)

export const LevelsScene: React.FC = () => <Levels theme="light" />

export const DarkLevelsScene: React.FC = () => <Levels theme="dark" />

const menu = [
  { label: 'Export as CSV', icon: FiDownload },
  { label: 'Export as PDF', icon: FiFileText },
  { label: 'Copy link', icon: FiLink },
]

export const ShadowsScene: React.FC = () => (
  <SceneCanvas height={340}>
    <div className="absolute top-[28px] left-[40px] h-[284px] w-[360px] overflow-hidden rounded-lg border border-ds-default bg-ds-elevation-surface">
      <div className="relative z-10 flex h-12 items-center bg-ds-elevation-surface px-space-md text-ds-heading-sm shadow-ds-elevation-overflow">
        Reports
      </div>
      <div className="flex flex-col gap-space-sm p-space-md">
        {['Revenue', 'Churn', 'Seats'].map(name => (
          <div
            key={name}
            className="flex h-14 items-center rounded-lg border border-ds-default px-space-sm text-ds-body-md"
          >
            {name} by month
          </div>
        ))}
      </div>
    </div>
    <span className="absolute top-[76px] left-[400px]">
      <Marker
        side="right"
        x="0px"
        y="0px"
        length={40}
        gap={0}
        label="shadow-ds-elevation-overflow"
      />
    </span>
    <div className="absolute top-[130px] left-[200px] flex w-[200px] flex-col gap-1 rounded-lg bg-ds-elevation-surface-raised p-space-md shadow-ds-elevation-raised">
      <span className="flex items-center justify-between text-ds-label-sm text-ds-subtle">
        Monthly revenue
        <FiMove aria-hidden className="size-3.5" />
      </span>
      <span className="text-ds-heading-md">$48,200</span>
      <Marker
        side="right"
        length={40}
        gap={0}
        label="shadow-ds-elevation-raised"
      />
    </div>
    <div className="absolute top-[214px] left-[240px] flex w-[190px] flex-col rounded-lg border border-ds-default bg-ds-elevation-surface py-1 shadow-ds-elevation-overlay">
      {menu.map(({ label, icon: Icon }) => (
        <span
          key={label}
          className="flex h-8 items-center gap-space-sm px-space-sm text-ds-body-sm"
        >
          <Icon aria-hidden className="size-3.5 text-(--fill-ds-icon-subtle)" />
          {label}
        </span>
      ))}
      <Marker
        side="right"
        length={40}
        gap={0}
        label="shadow-ds-elevation-overlay"
      />
    </div>
  </SceneCanvas>
)

export const LayeringScene: React.FC = () => (
  <SceneCanvas height={380}>
    <div className="absolute inset-[24px] overflow-hidden rounded-lg border border-ds-default bg-ds-elevation-surface">
      <div className="relative flex h-11 items-center border-b border-ds-default px-space-md text-ds-heading-sm">
        Billing
        <Num step={2} className="top-2.5 right-3" />
      </div>
      <div className="absolute top-11 left-0 h-[3px] w-2/3 bg-ds-primary-bold">
        <Num step={3} className="-top-2.5 left-[66%]" />
      </div>
      <div className="relative flex flex-col gap-space-sm p-space-md">
        <Num step={1} className="top-3 right-3" />
        {['Plan', 'Payment method', 'Invoices'].map(name => (
          <div
            key={name}
            className="h-12 rounded-lg border border-ds-default px-space-sm py-space-xs text-ds-body-sm text-ds-subtle"
          >
            {name}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-ds-elevation-surface-overlay backdrop-blur-ds-overlay" />
      <Num step={4} className="bottom-3 left-3" />
      <div className="absolute top-[86px] left-[150px] flex w-[380px] flex-col gap-space-sm rounded-xl border border-ds-default bg-ds-elevation-surface p-space-lg shadow-2xl">
        <Num step={5} className="-top-3 -left-3" />
        <span className="flex items-center justify-between text-ds-heading-sm">
          Change plan
          <FiX aria-hidden className="size-4 text-(--fill-ds-icon-subtle)" />
        </span>
        <span className="flex h-9 w-[200px] items-center rounded-md border border-ds-input bg-ds-input px-space-sm text-ds-body-md">
          Team
        </span>
        <div className="flex justify-end gap-space-xs">
          <Button size="sm" variant="outlineLight">
            Cancel
          </Button>
          <Button size="sm">Save</Button>
        </div>
      </div>
      <div className="absolute top-[190px] left-[174px] flex w-[200px] flex-col rounded-md border border-ds-default bg-ds-elevation-surface p-space-xs shadow-ds-elevation-overlay">
        <Num step={6} className="-top-3 -right-3" />
        {['Starter', 'Team', 'Business'].map(plan => (
          <span
            key={plan}
            className={cn(
              'flex h-8 items-center rounded-sm px-space-sm text-ds-body-sm',
              plan === 'Team' && 'bg-ds-selected text-ds-selected'
            )}
          >
            {plan}
          </span>
        ))}
      </div>
      <div className="absolute right-[16px] bottom-[16px] flex w-[220px] items-center gap-space-sm rounded-md border border-ds-default bg-ds-elevation-surface p-space-sm text-ds-body-sm shadow-md">
        <Num step={7} className="-top-3 -left-3" />
        Plan saved
      </div>
    </div>
  </SceneCanvas>
)

const Menu: React.FC<{ shadow: boolean }> = ({ shadow }) => (
  <div className="relative h-[150px] w-[280px] rounded-lg border border-ds-default bg-ds-elevation-surface p-space-sm">
    <span className="text-ds-label-md">Reports</span>
    <div
      className={cn(
        'absolute top-[44px] left-[60px] flex w-[170px] flex-col rounded-lg py-1',
        shadow
          ? 'border border-ds-default bg-ds-elevation-surface shadow-ds-elevation-overlay'
          : 'bg-ds-elevation-surface'
      )}
    >
      {menu.map(({ label, icon: Icon }) => (
        <span
          key={label}
          className="flex h-8 items-center gap-space-sm px-space-sm text-ds-body-sm"
        >
          <Icon aria-hidden className="size-3.5 text-(--fill-ds-icon-subtle)" />
          {label}
        </span>
      ))}
    </div>
  </div>
)

export const ShadowPairDoScene: React.FC = () => (
  <DoTile>
    <Menu shadow />
  </DoTile>
)

export const ShadowPairDontScene: React.FC = () => (
  <DoTile>
    <Menu shadow={false} />
  </DoTile>
)

const Dialog: React.FC<{ nested: boolean }> = ({ nested }) => (
  <div className="flex w-[280px] flex-col gap-space-sm rounded-xl border border-ds-default bg-ds-elevation-surface p-space-md shadow-ds-elevation-overlay">
    <span className="text-ds-heading-sm">Upgrade to Business</span>
    <div
      className={cn(
        'flex flex-col gap-0.5 rounded-lg p-space-sm',
        nested
          ? 'bg-ds-elevation-surface-raised shadow-ds-elevation-overlay'
          : 'bg-ds-elevation-surface-sunken'
      )}
    >
      <span className="text-ds-label-md">$24 per seat</span>
      <span className="text-ds-body-sm text-ds-subtle">
        Billed monthly, cancel anytime
      </span>
    </div>
  </div>
)

export const NestedShadowDoScene: React.FC = () => (
  <DoTile>
    <Dialog nested={false} />
  </DoTile>
)

export const NestedShadowDontScene: React.FC = () => (
  <DoTile>
    <Dialog nested />
  </DoTile>
)
