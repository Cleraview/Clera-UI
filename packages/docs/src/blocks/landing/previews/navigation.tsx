import type React from 'react'
import { FiChevronDown, FiChevronRight, FiFileText } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '../_utils/revealDelay'
import { Line, Panel, Stage } from './Stage'

export const BreadcrumbPreview: React.FC = () => (
  <Stage className="gap-1 text-label-sm">
    {['Home', 'Docs', 'Button'].map((crumb, i, all) => (
      <span
        key={crumb}
        className="mp-anim mp-rise flex items-center gap-1"
        style={revealDelay(i * 200)}
      >
        <span
          className={cn(
            i === all.length - 1
              ? 'font-semibold text-ds-default'
              : 'text-ds-link underline underline-offset-2'
          )}
        >
          {crumb}
        </span>
        {i < all.length - 1 && (
          <FiChevronRight className="size-3 text-ds-subtle" />
        )}
      </span>
    ))}
  </Stage>
)

export const MenuPreview: React.FC = () => (
  <Stage className="flex-col items-stretch justify-start gap-1 px-space-lg pt-space-md">
    <span className="flex items-center gap-space-sm rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-1.5">
      <span className="size-3 rounded-sm bg-ds-primary-bold" />
      <span className="flex items-center gap-0.5 text-label-xs font-semibold text-ds-default">
        Product
        <FiChevronDown className="size-3" />
      </span>
      <Line width="28px" />
      <Line width="34px" />
    </span>
    <Panel
      className="mp-anim mp-rise grid grid-cols-2 gap-space-xs p-space-sm"
      style={revealDelay(300)}
    >
      {[0, 1, 2, 3].map(i => (
        <span key={i} className="flex items-center gap-1">
          <span className="size-3 rounded-sm bg-ds-neutral" />
          <Line width={`${50 + i * 10}%`} />
        </span>
      ))}
    </Panel>
  </Stage>
)

export const PaginationPreview: React.FC = () => (
  <Stage className="gap-1">
    {['1', '2', '3', '…', '9'].map((page, i) => (
      <span
        key={page}
        className={cn(
          'flex size-7 items-center justify-center rounded-md text-label-sm',
          i === 1
            ? 'mp-anim mp-press bg-ds-primary-bold text-ds-inverse'
            : 'text-ds-default'
        )}
        style={i === 1 ? revealDelay(400) : undefined}
      >
        {page}
      </span>
    ))}
  </Stage>
)

export const ProgressPreview: React.FC = () => (
  <Stage className="items-start p-0">
    <span className="absolute inset-x-0 top-0 h-1 bg-ds-neutral-subtle">
      <span className="mp-anim mp-stream block h-full w-3/4 origin-left bg-ds-primary-bold" />
    </span>
    <span className="mt-space-lg flex w-48 flex-col gap-space-xs">
      <Line width="45%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="75%" />
    </span>
  </Stage>
)

const TREE = [
  { depth: 0, width: '60%' },
  { depth: 1, width: '50%' },
  { depth: 1, width: '64%', active: true },
  { depth: 1, width: '44%' },
  { depth: 0, width: '55%' },
]

export const TreeNavPreview: React.FC = () => (
  <Stage className="justify-start pl-space-xl">
    <span className="flex w-40 flex-col gap-1">
      {TREE.map((row, i) => (
        <span
          key={i}
          className={cn(
            'mp-anim mp-rise relative flex h-5 items-center gap-1 rounded px-1',
            row.depth && 'ml-3 border-l border-ds-default pl-2',
            row.active && 'bg-ds-selected'
          )}
          style={revealDelay(i * 120)}
        >
          {!row.depth && <FiFileText className="size-3 text-ds-subtle" />}
          <Line
            width={row.width}
            className={row.active ? 'bg-ds-primary-bold' : undefined}
          />
        </span>
      ))}
    </span>
  </Stage>
)

export const SectionIndicatorPreview: React.FC = () => (
  <Stage className="justify-between px-space-xl">
    <span className="flex w-40 flex-col gap-space-xs">
      <Line width="50%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="80%" />
      <Line width="65%" />
    </span>
    <span className="flex flex-col gap-1.5">
      {[0, 1, 2, 3, 4].map(i => (
        <span
          key={i}
          className={cn(
            'size-1.5 rounded-full',
            i === 2
              ? 'mp-anim mp-press bg-ds-primary-bold'
              : 'bg-ds-neutral-bold opacity-40'
          )}
          style={i === 2 ? revealDelay(400) : undefined}
        />
      ))}
    </span>
  </Stage>
)
