import React from 'react'
import { FiCheck } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { DoTile, Marker, SceneCanvas } from './Annotate'
import { cssVar } from '@/utils/styles/cssVar'

const Plan: React.FC<{
  name: string
  price: string
  selected?: boolean
  children?: React.ReactNode
}> = ({ name, price, selected, children }) => (
  <div
    className={cn(
      'relative flex w-[150px] flex-col gap-1 rounded-lg bg-ds-elevation-surface p-space-md',
      selected
        ? 'border-ds-thick border-ds-selected'
        : 'border-ds-thin border-ds-default'
    )}
  >
    <span className="flex items-center justify-between text-ds-label-md">
      {name}
      {selected ? (
        <span className="inline-flex size-4 items-center justify-center rounded-full bg-ds-selected-bold text-ds-inverse">
          <FiCheck aria-hidden className="size-3" />
        </span>
      ) : null}
    </span>
    <span className="text-ds-heading-md">{price}</span>
    <span className="text-ds-body-sm text-ds-subtle">per seat, monthly</span>
    {children}
  </div>
)

export const BorderAnatomyScene: React.FC = () => (
  <SceneCanvas height={320}>
    <div className="absolute top-[36px] left-[220px] flex w-[340px] flex-col gap-space-md rounded-lg border-ds-thin border-ds-default bg-ds-elevation-surface p-space-lg">
      <Marker
        side="left"
        y="40px"
        length={36}
        gap={0}
        label="border-ds-default"
        swatch={cssVar('border-color-ds-default')}
      />
      <span className="text-ds-heading-sm">Workspace name</span>
      <span className="relative flex h-9 items-center rounded-md border-ds-thin border-ds-input bg-ds-input px-space-sm text-ds-body-md">
        Northwind Finance
        <Marker
          side="right"
          length={60}
          gap={0}
          label="border-ds-input"
          swatch={cssVar('border-color-ds-input')}
        />
      </span>
      <span className="relative flex h-9 items-center rounded-md border-ds-thin border-ds-destructive bg-ds-input px-space-sm text-ds-body-md">
        north wind
        <Marker
          side="left"
          length={60}
          gap={0}
          label="border-ds-destructive"
          swatch={cssVar('border-color-ds-destructive')}
        />
      </span>
      <span className="text-ds-helper-error">
        Use letters, numbers and dashes only
      </span>
    </div>
  </SceneCanvas>
)

export const BorderWidthScene: React.FC = () => (
  <SceneCanvas height={300}>
    <div className="absolute top-[70px] left-[150px] flex gap-space-sm">
      <Plan name="Starter" price="$8">
        <Marker side="bottom" length={48} gap={0} label="border-ds-thin" />
      </Plan>
      <Plan name="Team" price="$16" selected>
        <Marker side="top" length={30} gap={0} label="border-ds-thick" />
      </Plan>
      <Plan name="Business" price="$24" />
    </div>
  </SceneCanvas>
)

const rows = [
  ['INV-204', 'Paid', '$1,200'],
  ['INV-205', 'Due May 9', '$640'],
  ['INV-206', 'Overdue', '$2,050'],
]

export const DividersScene: React.FC = () => (
  <SceneCanvas height={320}>
    <div className="absolute top-[36px] left-[200px] flex w-[380px] flex-col rounded-lg border border-ds-default bg-ds-elevation-surface">
      <div className="flex items-center justify-between p-space-md">
        <span className="text-ds-heading-sm">Invoices</span>
        <span className="text-ds-body-sm text-ds-subtle">May 2025</span>
      </div>
      <div className="relative border-t border-ds-default">
        <Marker side="left" length={36} gap={0} label="Section divider" />
      </div>
      {rows.map(([id, status, amount], index) => (
        <div
          key={id}
          className={cn(
            'relative mx-space-md flex h-11 items-center text-ds-body-md',
            index < rows.length - 1 && 'border-b border-ds-default'
          )}
        >
          <span className="w-24 text-ds-label-md">{id}</span>
          <span className="flex-1 text-ds-subtle">{status}</span>
          <span>{amount}</span>
          {index === 0 ? (
            <span className="absolute right-0 bottom-0">
              <Marker
                side="right"
                x="0px"
                y="0px"
                length={52}
                gap={16}
                label="Row divider, inset"
              />
            </span>
          ) : null}
        </div>
      ))}
      <div className="border-t border-ds-default p-space-md text-ds-label-md text-ds-link">
        View all invoices
      </div>
    </div>
  </SceneCanvas>
)

const Table: React.FC<{ boxed: boolean }> = ({ boxed }) => (
  <div className="w-full rounded-lg border border-ds-default bg-ds-elevation-surface p-space-sm">
    <span className="block px-1 pb-1 text-ds-label-md">Seats</span>
    <div className={cn(boxed && 'border border-ds-default')}>
      {['Ana Ortiz', 'Ben Okafor', 'Chen Wu'].map((name, index) => (
        <div
          key={name}
          className={cn(
            'flex h-8 items-center text-ds-body-sm',
            boxed
              ? 'border-b border-ds-default last:border-b-0'
              : index < 2 && 'border-b border-ds-default'
          )}
        >
          <span
            className={cn(
              'flex-1 px-1',
              boxed && 'h-full border-r border-ds-default flex items-center'
            )}
          >
            {name}
          </span>
          <span
            className={cn(
              'px-1 text-ds-subtle',
              boxed && 'h-full flex items-center'
            )}
          >
            Editor
          </span>
        </div>
      ))}
    </div>
  </div>
)

export const DoubleBorderDoScene: React.FC = () => (
  <DoTile className="px-space-2xl">
    <Table boxed={false} />
  </DoTile>
)

export const DoubleBorderDontScene: React.FC = () => (
  <DoTile className="px-space-2xl">
    <Table boxed />
  </DoTile>
)

const Settings: React.FC<{ dividers: 'groups' | 'all' }> = ({ dividers }) => {
  const items = [
    ['Company name', 'Northwind'],
    ['Billing email', 'billing@northwind.io'],
    ['Plan', 'Team, 18 seats'],
    ['Renews', 'June 1'],
  ]
  return (
    <div className="flex w-full flex-col rounded-lg border border-ds-default bg-ds-elevation-surface px-space-md py-space-xs">
      {items.map(([label, value], index) => (
        <div
          key={label}
          className={cn(
            'flex items-center justify-between py-1.5 text-ds-body-sm',
            dividers === 'all' &&
              index < items.length - 1 &&
              'border-b border-ds-bold',
            dividers === 'groups' &&
              index === 1 &&
              'mb-1 border-b border-ds-default pb-2.5'
          )}
        >
          <span className="text-ds-subtle">{label}</span>
          <span>{value}</span>
        </div>
      ))}
    </div>
  )
}

export const DividerDoScene: React.FC = () => (
  <DoTile className="px-space-2xl">
    <Settings dividers="groups" />
  </DoTile>
)

export const DividerDontScene: React.FC = () => (
  <DoTile className="px-space-2xl">
    <Settings dividers="all" />
  </DoTile>
)
