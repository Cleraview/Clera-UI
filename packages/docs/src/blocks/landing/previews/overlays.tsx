import type React from 'react'
import {
  FiAlertTriangle,
  FiChevronLeft,
  FiChevronRight,
  FiImage,
  FiMousePointer,
  FiSearch,
} from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '../_utils/revealDelay'
import { Line, Panel, Stage } from './Stage'

const Scrim: React.FC<{ at?: number; className?: string }> = ({
  at = 0,
  className,
}) => (
  <span
    className={cn('mp-anim mp-fade absolute inset-0 bg-ds-scrim', className)}
    style={revealDelay(at)}
  />
)

const MenuList: React.FC<{ at: number; rows?: number; active?: number }> = ({
  at,
  rows = 4,
  active = 1,
}) => (
  <Panel className="mp-anim mp-rise w-36 gap-0.5 p-1" style={revealDelay(at)}>
    {Array.from({ length: rows }, (_, i) => (
      <span
        key={i}
        className={cn(
          'flex h-5 items-center rounded px-2',
          i === active && 'bg-ds-neutral-subtle'
        )}
      >
        <Line width={`${50 + ((i * 17) % 35)}%`} />
      </span>
    ))}
  </Panel>
)

const Trigger: React.FC<{ label: string; at?: number }> = ({
  label,
  at = 0,
}) => (
  <span
    className="mp-anim mp-press rounded-md border border-ds-bold bg-ds-elevation-surface px-space-sm py-1 text-label-sm text-ds-default"
    style={revealDelay(at)}
  >
    {label}
  </span>
)

export const DialogPreview: React.FC = () => (
  <Stage>
    <Scrim />
    <Panel
      className="mp-anim mp-rise relative w-48 gap-space-xs p-space-sm"
      style={revealDelay(200)}
    >
      <Line width="55%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="70%" />
      <span className="mt-1 flex justify-end gap-1">
        <span className="h-4 w-10 rounded bg-ds-neutral" />
        <span className="h-4 w-10 rounded bg-ds-primary-bold" />
      </span>
    </Panel>
  </Stage>
)

export const AlertDialogPreview: React.FC = () => (
  <Stage>
    <Scrim />
    <Panel
      className="mp-anim mp-rise relative w-48 gap-space-xs p-space-sm"
      style={revealDelay(200)}
    >
      <span className="flex items-center gap-space-xs">
        <FiAlertTriangle className="size-4 text-ds-destructive" />
        <Line width="50%" className="bg-ds-neutral-bold" />
      </span>
      <Line width="85%" />
      <span className="mt-1 flex justify-end gap-1">
        <span className="h-4 w-10 rounded bg-ds-neutral" />
        <span
          className="mp-anim mp-press h-4 w-12 rounded bg-ds-destructive-bold"
          style={revealDelay(800)}
        />
      </span>
    </Panel>
  </Stage>
)

export const DrawerPreview: React.FC = () => (
  <Stage className="justify-end p-0">
    <Scrim />
    <span
      className="mp-anim mp-knob-lg relative flex h-full w-28 flex-col gap-space-xs border-l border-ds-default bg-ds-elevation-surface-overlay p-space-sm"
      style={revealDelay(150)}
    >
      <Line width="60%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="75%" />
      <Line width="85%" />
    </span>
  </Stage>
)

export const PopoverPreview: React.FC = () => (
  <Stage className="flex-col gap-1.5">
    <Panel
      className="mp-anim mp-rise w-40 gap-space-xs p-space-sm"
      style={revealDelay(300)}
    >
      <Line width="50%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="70%" />
    </Panel>
    <Trigger label="Details" />
  </Stage>
)

export const TooltipPreview: React.FC = () => (
  <Stage className="flex-col gap-1.5">
    <span
      className="mp-anim mp-rise rounded-md bg-ds-neutral-bold px-2 py-1 text-label-xs text-ds-inverse"
      style={revealDelay(350)}
    >
      Copy link
    </span>
    <Trigger label="Share" />
  </Stage>
)

export const DropdownMenuPreview: React.FC = () => (
  <Stage className="flex-col items-start gap-1 pl-16">
    <Trigger label="Options" />
    <MenuList at={300} />
  </Stage>
)

export const ContextMenuPreview: React.FC = () => (
  <Stage className="items-start justify-start pt-space-lg pl-20">
    <span className="relative">
      <FiMousePointer className="size-4 text-ds-default" />
      <span className="absolute top-3 left-3">
        <MenuList at={250} rows={3} active={0} />
      </span>
    </span>
  </Stage>
)

export const LightboxPreview: React.FC = () => (
  <Stage>
    <span className="absolute inset-0 bg-ds-neutral-bold" />
    <span className="relative flex items-center gap-space-sm text-ds-inverse">
      <FiChevronLeft className="size-4" />
      <span
        className="mp-anim mp-fade flex h-24 w-36 items-center justify-center rounded bg-ds-gray-bolder"
        style={revealDelay(200)}
      >
        <FiImage className="size-6 text-ds-inverse" />
      </span>
      <FiChevronRight className="size-4" />
    </span>
  </Stage>
)

const SearchPanel: React.FC<{ query: string; tree?: boolean }> = ({
  query,
  tree,
}) => (
  <Panel className="w-52 gap-1 p-1.5">
    <span className="flex h-6 items-center gap-1.5 border-b border-ds-default px-1 pb-1 text-label-xs text-ds-default">
      <FiSearch className="size-3 text-ds-subtle" />
      <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
        {query}
      </span>
    </span>
    {[0, 1, 2].map(i => (
      <span
        key={i}
        className={cn(
          'mp-anim mp-rise flex h-5 items-center gap-1 rounded px-1',
          i === 0 && 'bg-ds-neutral-subtle',
          tree && i > 0 && 'ml-3 border-l border-ds-default pl-2'
        )}
        style={revealDelay(700 + i * 150)}
      >
        <Line width={`${70 - i * 12}%`} />
      </span>
    ))}
  </Panel>
)

export const CommandPreview: React.FC = () => (
  <Stage>
    <SearchPanel query="Open settings" />
  </Stage>
)

export const SearchDialogPreview: React.FC = () => (
  <Stage>
    <Scrim className="opacity-60" />
    <span className="relative">
      <SearchPanel query="button" tree />
    </span>
  </Stage>
)

export const SpotlightPreview: React.FC = () => (
  <Stage className="justify-start gap-space-md pl-space-xl">
    <span className="relative flex flex-col gap-1.5">
      <span className="h-6 w-20 rounded-md bg-ds-neutral" />
      <span className="relative z-10 h-6 w-20 rounded-md bg-ds-primary-bold" />
      <span className="h-6 w-20 rounded-md bg-ds-neutral" />
      <span
        className="mp-anim mp-ring absolute top-[30px] -left-1 h-8 w-22 rounded-lg border-2 border-(--background-color-ds-primary-bold)"
        style={revealDelay(300)}
      />
    </span>
    <Panel
      className="mp-anim mp-rise w-28 gap-1.5 p-space-xs"
      style={revealDelay(450)}
    >
      <Line width="70%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <span className="mt-0.5 flex justify-between">
        <span className="text-label-xs text-ds-subtle">1 of 3</span>
        <span className="h-3 w-8 rounded bg-ds-primary-bold" />
      </span>
    </Panel>
  </Stage>
)
