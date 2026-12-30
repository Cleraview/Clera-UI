import React from 'react'
import {
  FiCode,
  FiDroplet,
  FiFileText,
  FiHash,
  FiLayers,
  FiType,
  FiZap,
} from 'react-icons/fi'
import { LuRuler } from 'react-icons/lu'
import { MdCheckCircle, MdInfo } from 'react-icons/md'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import { Marker, SceneCanvas, TokenPill } from './Annotate'
import { cssVar } from '@/utils/styles/cssVar'

const ink = 'bg-(--text-color-ds-default)'

const HLine: React.FC<{ x: number; y: number; width: number }> = ({
  x,
  y,
  width,
}) => (
  <span
    className={cn('absolute h-0.5', ink)}
    style={{ left: x, top: y - 1, width }}
  />
)

const VLine: React.FC<{ x: number; y: number; height: number }> = ({
  x,
  y,
  height,
}) => (
  <span
    className={cn('absolute w-0.5', ink)}
    style={{ left: x - 1, top: y, height }}
  />
)

const Dot: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <span
    className={cn('absolute size-2 rounded-full', ink)}
    style={{ left: x - 4, top: y - 4 }}
  />
)

export const IconTokenScene: React.FC = () => (
  <SceneCanvas height={220}>
    <div className="absolute top-[52px] left-[320px] flex w-[420px] gap-space-sm rounded-lg bg-ds-success p-space-md">
      <span className="relative inline-flex size-6 shrink-0">
        <MdCheckCircle
          aria-hidden
          className="size-6 text-(--fill-ds-icon-success)"
        />
        <Marker
          side="left"
          length={44}
          label="fill-ds-icon-success"
          swatch={cssVar('fill-ds-icon-success')}
        />
      </span>
      <div className="flex flex-col gap-1">
        <span className="text-ds-heading-sm">Payment received</span>
        <span className="text-ds-body-md">
          Invoice INV-204 is paid. A receipt is on its way to your inbox.
        </span>
        <span className="mt-1 text-ds-body-md text-ds-link">View receipt</span>
      </div>
    </div>
  </SceneCanvas>
)

const IconChoice: React.FC<{ token: string }> = ({ token }) => (
  <SceneCanvas width={380} height={220} className="rounded-none">
    <div className="absolute top-[92px] left-[96px] flex w-[250px] gap-space-sm rounded-lg bg-ds-info p-space-md">
      <span className="relative inline-flex size-6 shrink-0">
        <MdInfo
          aria-hidden
          className="size-6"
          style={{ color: cssVar(token) }}
        />
        <Marker side="top" length={28} label={token} swatch={cssVar(token)} />
      </span>
      <div className="flex flex-col gap-1">
        <span className="text-ds-heading-sm">Plan renews soon</span>
        <span className="text-ds-body-md">Pro renews on May 2.</span>
        <span className="text-ds-body-md text-ds-link">Manage billing</span>
      </div>
    </div>
  </SceneCanvas>
)

export const IconDoScene: React.FC = () => (
  <IconChoice token="fill-ds-icon-info" />
)

export const IconDontScene: React.FC = () => (
  <IconChoice token="fill-ds-icon-accent-blue" />
)

const foundations = [
  { label: 'Color', icon: FiDroplet },
  { label: 'Elevation', icon: FiLayers },
  { label: 'Spacing', icon: LuRuler },
  { label: 'Typography', icon: FiType },
  { label: 'Motion', icon: FiZap },
]

const layers = [
  { label: 'Raw value', value: '#7008E7', y: 64 },
  { label: 'Palette', value: 'violet.700', y: 128 },
  { label: 'Semantic token', value: 'bg-ds-primary-bold', y: 192 },
]

const outputs = [
  {
    label: 'Tailwind class',
    value: 'bg-ds-primary-bold',
    icon: FiCode,
    y: 84,
  },
  {
    label: 'CSS variable',
    value: '--background-color-ds-primary-bold',
    icon: FiHash,
    y: 172,
  },
  {
    label: 'Token source',
    value: 'color.background.ds.primary.bold',
    icon: FiFileText,
    y: 260,
  },
]

const Caption: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="font-mono text-[11px] leading-4 text-ds-subtle">
    {children}
  </span>
)

export const EnvironmentsScene: React.FC = () => (
  <SceneCanvas height={330}>
    {foundations.map(({ label, icon: Icon }, index) => (
      <span
        key={label}
        className={cn(
          'absolute left-[24px] flex h-9 w-[128px] items-center gap-2 rounded-md px-2 font-mono text-[13px]',
          index === 0
            ? 'bg-ds-neutral text-ds-default'
            : 'bg-ds-neutral-subtle text-ds-subtlest'
        )}
        style={{ top: 70 + index * 44 }}
      >
        <span
          className={cn(
            'inline-flex size-6 items-center justify-center rounded-sm',
            index === 0 ? 'bg-ds-primary-bold text-ds-inverse' : 'bg-ds-neutral'
          )}
        >
          <Icon aria-hidden className="size-3.5" />
        </span>
        {label}
      </span>
    ))}
    <HLine x={152} y={88} width={24} />
    <VLine x={176} y={88} height={138} />
    {layers.map(({ label, value, y }) => (
      <React.Fragment key={label}>
        <HLine x={176} y={y + 34} width={10} />
        <Dot x={186} y={y + 34} />
        <span
          className="absolute left-[194px] flex flex-col gap-1"
          style={{ top: y }}
        >
          <Caption>{label}</Caption>
          <TokenPill swatch={cssVar('background-color-ds-primary-bold')}>
            {value}
          </TokenPill>
        </span>
      </React.Fragment>
    ))}
    <HLine x={378} y={226} width={8} />
    <VLine x={386} y={103} height={176} />
    {outputs.map(({ label, value, icon: Icon, y }) => (
      <React.Fragment key={label}>
        <HLine x={386} y={y + 20} width={22} />
        <Dot x={410} y={y + 20} />
        <span
          className="absolute left-[418px] inline-flex size-10 items-center justify-center rounded-lg border border-ds-default bg-ds-elevation-surface-raised text-ds-default shadow-ds-elevation-raised"
          style={{ top: y }}
        >
          <Icon aria-hidden className="size-5" />
        </span>
        <span
          className="absolute left-[470px] flex flex-col gap-1"
          style={{ top: y - 6 }}
        >
          <Caption>{label}</Caption>
          <TokenPill>{value}</TokenPill>
        </span>
      </React.Fragment>
    ))}
  </SceneCanvas>
)

export const ColorExampleScene: React.FC = () => (
  <SceneCanvas height={280}>
    <div className="absolute top-[-24px] left-[-24px] flex w-[620px] flex-col gap-space-lg rounded-lg bg-ds-elevation-surface p-space-lg pt-[64px] pl-[64px] shadow-ds-elevation-overlay">
      <p className="relative m-0 text-ds-body-lg text-ds-default">
        Deleting this workspace removes its 3 dashboards and every saved report.
        Shared links will stop working.
        <Marker side="bottom" x="28%" length={96} label="text-ds-default" />
      </p>
      <div className="flex justify-end gap-space-sm">
        <Button variant="ghost" size="md" tabIndex={-1}>
          Cancel
        </Button>
        <span className="relative inline-flex">
          <span className="inline-flex h-9 items-center rounded-md bg-ds-destructive-bold-hovered px-space-md text-ds-label-md font-semibold text-ds-inverse">
            Delete
          </span>
          <Marker
            side="bottom"
            length={48}
            label="bg-ds-destructive-bold-hovered"
          />
        </span>
      </div>
    </div>
  </SceneCanvas>
)

export const ElevationExampleScene: React.FC = () => (
  <SceneCanvas height={250}>
    <div className="absolute top-[96px] left-[330px] flex w-[420px] gap-space-sm rounded-lg border border-ds-default bg-ds-elevation-surface p-space-md shadow-ds-elevation-overlay">
      <Marker
        side="top"
        x="63%"
        y="28px"
        gap={0}
        length={48}
        label="bg-ds-elevation-surface"
        swatch={cssVar('background-color-ds-elevation-surface')}
        swatchClassName="border border-(--border-color-ds-input)"
      />
      <Marker
        side="left"
        y="50%"
        length={36}
        label="shadow-ds-elevation-overlay"
        swatchClassName="border border-(--border-color-ds-input) bg-ds-elevation-surface shadow-ds-elevation-overlay"
      />
      <MdCheckCircle
        aria-hidden
        className="size-6 shrink-0 text-(--fill-ds-icon-success)"
      />
      <div className="flex flex-col gap-space-xs">
        <span className="text-ds-heading-sm">Revenue report is ready</span>
        <span className="flex items-center gap-2 text-ds-body-md text-ds-link">
          Download CSV
          <span className="text-ds-subtle">·</span>
          Share link
        </span>
      </div>
    </div>
  </SceneCanvas>
)

const band =
  'absolute border-dashed border-ds-bold bg-ds-neutral [border-width:1px]'

export const SpacingExampleScene: React.FC = () => (
  <SceneCanvas height={300}>
    <div className="absolute top-[86px] left-[240px] h-[260px] w-[600px] rounded-tl-lg bg-ds-elevation-surface shadow-ds-elevation-overlay">
      <span className={cn(band, 'top-0 right-0 left-0 h-[28px]')} />
      <span className={cn(band, 'top-0 bottom-0 left-0 w-[28px]')} />
      <span className={cn(band, 'top-[64px] right-0 left-[28px] h-[12px]')} />
      <span className="absolute top-[28px] left-[28px] text-ds-heading-xl leading-9">
        Upgrade to Pro
      </span>
      <span className="absolute top-[76px] left-[28px] w-[520px] text-ds-body-lg">
        Get unlimited seats, audit logs and priority support. Your data stays
        where it is.
      </span>
      <Marker side="top" x="90px" y="14px" length={44} label="p-space-lg" />
      <Marker side="left" x="44px" y="70px" length={52} label="gap-space-sm" />
      <Marker side="left" x="14px" y="150px" length={52} label="p-space-lg" />
    </div>
  </SceneCanvas>
)

const mentions = ['@Ana', '@Malik', '@Yuki', '@Sam']

export const TypographyExampleScene: React.FC = () => (
  <SceneCanvas height={330}>
    <div className="absolute top-[36px] left-[300px] h-[340px] w-[440px] rounded-lg bg-ds-elevation-surface-raised p-[28px] shadow-ds-elevation-raised">
      <div className="flex h-10 items-center text-ds-heading-2xl">
        Q3 growth review
      </div>
      <div className="mt-4 flex h-7 items-center text-ds-heading-md">
        Owners
      </div>
      <div className="mt-2 flex h-8 items-center gap-2 text-ds-body-md">
        {mentions.map((name, index) => (
          <span
            key={name}
            className={cn(
              'rounded-full px-2.5 py-0.5',
              index === 0
                ? 'bg-ds-primary-bold text-ds-inverse'
                : 'bg-ds-neutral text-ds-default'
            )}
          >
            {name}
          </span>
        ))}
      </div>
      <div className="mt-5 flex h-7 items-center text-ds-heading-md">
        Highlights
      </div>
      <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-ds-body-lg">
        <li>Monthly recurring revenue up 18%</li>
        <li>Churn down to 2.1%</li>
      </ul>
    </div>
    <span className="absolute top-[70px] right-[502px]">
      <TokenPill>text-ds-heading-2xl</TokenPill>
    </span>
    <HLine x={280} y={84} width={34} />
    <Dot x={314} y={84} />
    <span className="absolute top-[120px] right-[516px]">
      <TokenPill>text-ds-heading-md</TokenPill>
    </span>
    <HLine x={266} y={134} width={48} />
    <VLine x={286} y={134} height={88} />
    <HLine x={286} y={222} width={28} />
    <Dot x={314} y={134} />
    <Dot x={314} y={222} />
  </SceneCanvas>
)
