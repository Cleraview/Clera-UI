import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { Anchor, DoTile, Marker, SceneCanvas, TokenPill } from './Annotate'

export const HierarchyScene: React.FC = () => (
  <SceneCanvas height={400}>
    <div className="absolute top-[28px] left-[200px] flex w-[380px] flex-col gap-space-md rounded-lg border border-ds-default bg-ds-elevation-surface p-space-lg">
      <div className="flex flex-col gap-1">
        <Anchor className="self-start">
          <span className="text-ds-heading-2xl">Q3 revenue</span>
          <Marker
            side="left"
            length={40}
            gap={28}
            label="text-ds-heading-2xl"
          />
        </Anchor>
        <Anchor className="self-start">
          <span className="text-ds-body-md text-ds-subtle">
            July to September, all workspaces
          </span>
          <Marker side="right" length={20} gap={8} label="text-ds-body-md" />
        </Anchor>
      </div>
      <div className="flex flex-col gap-space-sm rounded-lg border border-ds-default p-space-md">
        <Anchor className="self-start">
          <span className="text-ds-heading-md">Revenue by plan</span>
          <Marker side="left" length={40} gap={44} label="text-ds-heading-md" />
        </Anchor>
        <div className="flex flex-col">
          <div className="flex border-b border-ds-default pb-1">
            <Anchor className="flex-1">
              <span className="text-ds-label-sm text-ds-subtle">Plan</span>
              <Marker
                side="left"
                length={40}
                gap={44}
                label="text-ds-label-sm"
              />
            </Anchor>
            <span className="text-ds-label-sm text-ds-subtle">MRR</span>
          </div>
          {[
            ['Business', '$21,400'],
            ['Team', '$18,900'],
            ['Starter', '$7,900'],
          ].map(([plan, mrr], index) => (
            <div
              key={plan}
              className="flex border-b border-ds-default py-1.5 text-ds-body-md last:border-b-0"
            >
              <span className="flex-1">{plan}</span>
              {index === 1 ? (
                <Anchor>
                  <span className="tabular-nums">{mrr}</span>
                  <Marker
                    side="right"
                    length={52}
                    gap={30}
                    label="text-ds-body-md"
                  />
                </Anchor>
              ) : (
                <span className="tabular-nums">{mrr}</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <Anchor className="self-start">
        <span className="text-ds-helper-text">
          Amounts are in USD and exclude tax.
        </span>
        <Marker side="right" length={40} gap={8} label="text-ds-helper-text" />
      </Anchor>
    </div>
  </SceneCanvas>
)

export const FontsScene: React.FC = () => (
  <SceneCanvas height={300}>
    <div className="absolute inset-x-[40px] top-[32px] grid grid-cols-2 gap-space-lg">
      <div className="flex h-[236px] flex-col justify-between rounded-lg border border-ds-default bg-ds-elevation-surface p-space-lg">
        <span className="font-sans text-[72px] leading-none font-bold">Aa</span>
        <span className="flex flex-col gap-1">
          <span className="text-ds-heading-md">Satoshi</span>
          <span className="text-ds-body-sm text-ds-subtle">
            Interface, headings and body text
          </span>
          <span className="flex gap-space-sm text-ds-body-md">
            <span className="font-normal">Regular</span>
            <span className="font-medium">Medium</span>
            <span className="font-semibold">Semibold</span>
            <span className="font-bold">Bold</span>
          </span>
        </span>
        <TokenPill className="self-start">font-sans</TokenPill>
      </div>
      <div className="flex h-[236px] flex-col justify-between rounded-lg border border-ds-default bg-ds-elevation-surface p-space-lg">
        <span className="font-mono text-[72px] leading-none font-bold">Aa</span>
        <span className="flex flex-col gap-1">
          <span className="text-ds-heading-md">JetBrains Mono</span>
          <span className="text-ds-body-sm text-ds-subtle">
            Code, tokens, IDs and keys
          </span>
          <span className="font-mono text-[13px]">
            const plan = &apos;team&apos; 0O 1lI
          </span>
        </span>
        <TokenPill className="self-start">font-mono</TokenPill>
      </div>
    </div>
  </SceneCanvas>
)

const ramp = [
  ['text-2xs', 10],
  ['text-xs', 12],
  ['text-sm', 14],
  ['text-base', 16],
  ['text-lg', 18],
  ['text-xl', 20],
  ['text-2xl', 24],
  ['text-3xl', 30],
  ['text-4xl', 36],
] as const

export const TypeScaleScene: React.FC = () => (
  <SceneCanvas height={260}>
    <div className="absolute inset-x-[40px] top-[40px] flex items-end justify-between">
      {ramp.map(([cls, px]) => (
        <div key={cls} className="flex flex-col items-center gap-space-sm">
          <span className={cn('leading-none font-semibold', cls)}>Aa</span>
          <span
            className={cn(
              'font-mono text-[11px]',
              cls === 'text-sm' ? 'font-bold text-ds-default' : 'text-ds-subtle'
            )}
          >
            {px}
          </span>
        </div>
      ))}
    </div>
    <div className="absolute bottom-[36px] left-0 flex w-full justify-center">
      <TokenPill>
        --font-size-base: 14px · every step is a ratio of it
      </TokenPill>
    </div>
  </SceneCanvas>
)

export const CodeScene: React.FC = () => (
  <SceneCanvas height={320}>
    <div className="absolute top-[36px] left-[170px] flex w-[440px] flex-col gap-space-md rounded-lg border border-ds-default bg-ds-elevation-surface p-space-lg">
      <p className="m-0 text-ds-body-md">
        Set{' '}
        <Anchor>
          <code className="text-ds-code-md">billingEmail</code>
          <Marker side="top" length={28} gap={4} label="text-ds-code-md" />
        </Anchor>{' '}
        on the workspace to send invoices somewhere other than the owner.
      </p>
      <div className="relative rounded-md bg-ds-elevation-surface-sunken p-space-sm font-mono text-[13px] leading-5">
        <span className="text-ds-code-keyword">await</span>{' '}
        <span className="text-ds-code-function">updateWorkspace</span>
        <span className="text-ds-code-punctuation">(</span>
        <span className="text-ds-code-punctuation">{'{'}</span>
        <br />
        {'  '}
        <span className="pl-4 text-ds-code-property">billingEmail</span>
        <span className="text-ds-code-punctuation">: </span>
        <span className="text-ds-code-string">
          &apos;billing@northwind.io&apos;
        </span>
        <span className="text-ds-code-punctuation">,</span>
        <br />
        <span className="text-ds-code-punctuation">{'})'}</span>
        <Marker side="left" length={40} gap={0} label="CodeBlock" />
        <Marker
          side="bottom"
          x="70%"
          length={36}
          gap={0}
          label="font-mono · text-mono 13px"
        />
      </div>
    </div>
  </SceneCanvas>
)

const Outline: React.FC<{ skip: boolean }> = ({ skip }) => {
  const items = skip
    ? [
        ['h1', 'Billing', 'text-ds-heading-xl'],
        ['h4', 'Payment method', 'text-ds-label-md'],
        ['h2', 'Invoices', 'text-ds-heading-lg'],
      ]
    : [
        ['h1', 'Billing', 'text-ds-heading-xl'],
        ['h2', 'Payment method', 'text-ds-heading-lg'],
        ['h3', 'Card on file', 'text-ds-heading-sm'],
      ]
  return (
    <div className="flex w-[260px] flex-col gap-space-xs rounded-lg border border-ds-default bg-ds-elevation-surface p-space-md">
      {items.map(([tag, text, cls]) => (
        <span key={text} className="flex items-baseline gap-space-sm">
          <span className="w-6 font-mono text-[11px] text-ds-subtle">
            {tag}
          </span>
          <span className={cls}>{text}</span>
        </span>
      ))}
    </div>
  )
}

export const HeadingOrderDoScene: React.FC = () => (
  <DoTile>
    <Outline skip={false} />
  </DoTile>
)

export const HeadingOrderDontScene: React.FC = () => (
  <DoTile>
    <Outline skip />
  </DoTile>
)

const copy =
  'Invoices go to the billing email on the first day of each month. You can download past invoices as PDF from this page at any time.'

const Measure: React.FC<{ label: string; className?: string }> = ({
  label,
  className,
}) => (
  <span className={cn('flex flex-col gap-1.5', className)}>
    <span className="relative flex h-5 items-center justify-center rounded-sm bg-(--chart-ds-magenta-bold)/20">
      <span className="absolute inset-y-0 left-0 w-0.5 bg-(--chart-ds-magenta-bold)" />
      <span className="absolute inset-y-0 right-0 w-0.5 bg-(--chart-ds-magenta-bold)" />
      <TokenPill>{label}</TokenPill>
    </span>
  </span>
)

export const LineLengthDoScene: React.FC = () => (
  <DoTile>
    <div className="flex max-w-[30ch] flex-col gap-space-xs">
      <Measure label="14px · about 50 characters" />
      <p className="m-0 text-ds-body-md">{copy}</p>
    </div>
  </DoTile>
)

export const LineLengthDontScene: React.FC = () => (
  <DoTile className="px-space-xs">
    <div className="flex flex-col gap-space-xs">
      <Measure label="10px · over 80 characters" />
      <p className="m-0 text-[10px] leading-4">
        {copy} {copy}
      </p>
    </div>
  </DoTile>
)
