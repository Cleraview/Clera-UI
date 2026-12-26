import type React from 'react'
import { FiCopy, FiImage } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '../_utils/revealDelay'
import { Line, Panel, Stage } from './Stage'

const AVATARS = [
  { initials: 'AL', className: 'bg-ds-accent-blue-subtle' },
  { initials: 'GH', className: 'bg-ds-accent-green-subtle' },
  { initials: 'KJ', className: 'bg-ds-accent-orange-subtle' },
  { initials: '+3', className: 'bg-ds-neutral' },
]

export const AvatarPreview: React.FC = () => (
  <Stage>
    <span className="flex -space-x-2">
      {AVATARS.map((avatar, i) => (
        <span
          key={avatar.initials}
          className={cn(
            'mp-anim mp-rise flex size-10 items-center justify-center rounded-full border-2 border-(--background-color-ds-elevation-surface-sunken) text-label-sm font-semibold text-ds-default',
            avatar.className
          )}
          style={revealDelay(i * 150)}
        >
          {avatar.initials}
        </span>
      ))}
    </span>
  </Stage>
)

export const BrandLogoPreview: React.FC = () => (
  <Stage className="gap-space-sm">
    <span className="mp-anim mp-press flex size-10 items-center justify-center rounded-xl bg-ds-primary-bold text-heading-md text-ds-inverse">
      C
    </span>
    <span
      className="mp-anim mp-fade text-heading-lg text-ds-default"
      style={revealDelay(250)}
    >
      Clera
    </span>
  </Stage>
)

export const CardPreview: React.FC = () => (
  <Stage>
    <Panel className="mp-anim mp-rise w-44 overflow-hidden">
      <span className="flex h-14 items-center justify-center bg-ds-neutral">
        <FiImage className="size-5 text-ds-subtle" />
      </span>
      <span className="flex flex-col gap-1.5 p-space-sm">
        <Line width="60%" className="bg-ds-neutral-bold" />
        <Line width="90%" />
      </span>
    </Panel>
  </Stage>
)

const CODE = [
  ['w-8 bg-ds-accent-violet-subtle', 'w-16 bg-ds-accent-blue-subtle'],
  ['ml-3 w-10 bg-ds-accent-green-subtle', 'w-12 bg-ds-neutral'],
  ['ml-3 w-14 bg-ds-accent-orange-subtle'],
  ['w-6 bg-ds-accent-violet-subtle'],
]

export const CodeBlockPreview: React.FC = () => (
  <Stage>
    <Panel className="w-52 gap-1.5 p-space-sm">
      <span className="mb-0.5 flex items-center justify-between">
        <span className="flex gap-1">
          <span className="h-3 w-8 rounded-sm bg-ds-selected" />
          <span className="h-3 w-8 rounded-sm bg-ds-neutral" />
        </span>
        <FiCopy className="size-3 text-ds-subtle" />
      </span>
      {CODE.map((row, i) => (
        <span
          key={i}
          className="mp-anim mp-rise flex gap-1"
          style={revealDelay(i * 150)}
        >
          {row.map(token => (
            <span key={token} className={cn('h-2 rounded-full', token)} />
          ))}
        </span>
      ))}
    </Panel>
  </Stage>
)

export const AnimatePreview: React.FC = () => (
  <Stage className="gap-space-sm">
    {['mp-rise', 'mp-grow', 'mp-fade'].map((motion, i) => (
      <span
        key={motion}
        className={cn(
          'mp-anim size-10 origin-bottom rounded-lg bg-ds-primary-bold',
          motion,
          i === 1 && 'bg-ds-discovery-bold',
          i === 2 && 'bg-ds-success-bold'
        )}
        style={revealDelay(i * 200)}
      />
    ))}
  </Stage>
)
