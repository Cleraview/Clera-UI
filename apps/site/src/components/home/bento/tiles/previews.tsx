import type React from 'react'
import {
  FiBarChart2,
  FiClock,
  FiCommand,
  FiFolder,
  FiHeart,
  FiLayers,
  FiMessageSquare,
  FiNavigation2,
  FiUploadCloud,
  FiVolume2,
} from 'react-icons/fi'
import { Avatar } from '@clera/ui'
import { revealDelay } from '~/utils/motion/revealDelay'

export const TypographyPreview: React.FC = () => (
  <div className="mp-anim mp-rise absolute top-0 left-0 w-[115%] rounded-tl-xl border border-ds-default bg-ds-elevation-surface p-space-lg shadow-sm">
    <p className="text-ds-heading-xl text-ds-default">Q3 Launch Plan</p>
    <p className="mt-space-sm flex flex-wrap items-center gap-x-space-md gap-y-1 text-ds-body-sm text-ds-subtle">
      <span className="flex items-center gap-1.5">
        <Avatar name="Ada Lovelace" size="xs" />
        By Ada Lovelace
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-ds-success-bold" />
        Approved
      </span>
      <span className="flex items-center gap-1">
        <FiClock className="size-3.5" />
        12 mins
      </span>
      <span className="flex items-center gap-1">
        <FiBarChart2 className="size-3.5" />
        320
      </span>
      <span className="flex items-center gap-1">
        <FiHeart className="size-3.5" />
        32
      </span>
    </p>
    <p className="mt-space-md text-ds-body-md text-ds-default">
      <strong>Objective</strong>: launch Clera 1.0 to product teams and show how
      one design language covers web, data and AI screens without extra design
      work.
    </p>
    <p className="mt-space-md text-ds-heading-sm text-ds-default">Audience</p>
    <p className="mt-1 text-ds-body-md text-ds-subtle">
      Product designers and frontend engineers building SaaS dashboards.
    </p>
  </div>
)

export const AiPreview: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center pr-space-lg pb-space-lg">
    <span className="relative">
      <FiNavigation2
        className="mp-anim mp-rise absolute -top-space-xl left-space-xs size-9 -rotate-45 overflow-visible fill-ds-neutral-bold stroke-ds-inverse text-ds-default"
        style={revealDelay(300)}
      />
      <span className="mp-anim mp-rise block rounded-full bg-[conic-gradient(from_120deg,var(--chart-ds-categorical-1),var(--chart-ds-categorical-2),var(--chart-ds-categorical-3),var(--chart-ds-categorical-1))] p-[3px]">
        <span className="block rounded-full bg-ds-neutral-bold px-space-lg py-space-sm text-ds-heading-2xl whitespace-nowrap text-ds-inverse lg:px-space-md lg:text-ds-heading-xl xl:px-space-lg xl:text-ds-heading-2xl">
          Clera AI
        </span>
      </span>
    </span>
  </div>
)

const COMPONENT_ROWS = [
  { icon: FiMessageSquare, name: 'Bubble' },
  { icon: FiCommand, name: 'Command', badge: 'New' },
  { icon: FiLayers, name: 'Dialog' },
  { icon: FiNavigation2, name: 'Navigation' },
  { icon: FiUploadCloud, name: 'Upload' },
]

export const ComponentsPreview: React.FC = () => (
  <div className="absolute top-0 left-0 w-[120%] rounded-tl-xl border border-ds-default bg-ds-elevation-surface py-space-sm">
    <ul className="list-none">
      {COMPONENT_ROWS.map((row, index) => (
        <li
          key={row.name}
          className="mp-anim mp-rise flex items-center gap-space-md px-space-lg py-space-sm text-ds-heading-lg text-ds-default"
          style={revealDelay(index * 80)}
        >
          <row.icon className="size-6 shrink-0 text-ds-subtle" />
          {row.name}
          {row.badge ? (
            <span className="rounded-sm border border-ds-brand px-1.5 text-ds-label-md text-ds-primary">
              {row.badge}
            </span>
          ) : null}
        </li>
      ))}
    </ul>
    <div className="mx-space-lg my-space-xs border-t border-ds-default" />
    <p className="flex items-center gap-space-md px-space-lg py-space-sm text-ds-heading-lg text-ds-default">
      <FiFolder className="size-6 shrink-0 text-ds-subtle" />
      Showcases
    </p>
  </div>
)

const OPTIONS = ['Assignee', 'Goal', 'Project', 'Status']

export const AccessibilityPreview: React.FC = () => (
  <div className="absolute inset-0">
    <div className="absolute top-0 left-0 w-[70%]">
      <div className="flex items-center rounded-md border-2 border-ds-brand bg-ds-elevation-surface px-space-md py-space-sm text-ds-body-lg text-ds-subtle">
        Sprint
        <span className="mp-caret ml-px h-5 w-px bg-ds-neutral-bold" />
      </div>
      <ul className="mt-space-xs list-none rounded-md border border-ds-default bg-ds-elevation-surface py-1 shadow-sm">
        {OPTIONS.map((option, index) => (
          <li
            key={option}
            className={
              index === 0
                ? 'mx-1 rounded-sm px-space-md py-space-xs text-ds-body-lg text-ds-default outline-2 -outline-offset-2 outline-(--border-color-ds-focused)'
                : 'mx-1 px-space-md py-space-xs text-ds-body-lg text-ds-subtle'
            }
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
    <div
      className="mp-anim mp-rise absolute top-space-xl right-space-lg w-72 rounded-2xl bg-ds-neutral-bold p-space-md text-ds-inverse shadow-ds-elevation-overlay"
      style={revealDelay(400)}
    >
      <span className="inline-flex items-center gap-space-xs rounded-full bg-ds-elevation-surface/15 px-space-sm py-1 text-ds-label-md">
        <FiVolume2 className="size-4" />
        Screen reader
      </span>
      <p className="mt-space-sm border-l-2 border-current pl-space-sm text-ds-body-lg">
        Assignee, not selected, menu item, (1 of 4)
      </p>
    </div>
  </div>
)

const TOKEN_ROWS = [
  ['text-ds-primary', 'bg-ds-success-bold', 'border-ds-warning'],
  ['bg-ds-destructive-bold', 'text-ds-subtle', 'bg-ds-info'],
  ['border-ds-focused', 'bg-ds-warning-bold', 'text-ds-inverse'],
  ['bg-ds-primary-bold', 'shadow-ds-elevation-overlay', 'text-ds-success'],
  ['bg-ds-neutral-bold', 'border-ds-bold', 'bg-ds-info-bold'],
]

const TOKEN_DOTS = [
  'bg-ds-primary-bold',
  'bg-ds-success-bold',
  'bg-ds-warning-bold',
  'bg-ds-destructive-bold',
  'bg-ds-info-bold',
  'bg-ds-neutral-bold',
]

export const TokensPreview: React.FC = () => (
  <div className="absolute inset-0 flex flex-col gap-space-sm">
    {TOKEN_ROWS.map((row, rowIndex) => (
      <div
        key={rowIndex}
        className={`mp-anim mp-rise flex gap-space-xs whitespace-nowrap ${rowIndex % 2 ? '-ml-space-2xl' : '-ml-space-sm'}`}
        style={revealDelay(rowIndex * 80)}
      >
        {row.map((token, index) => (
          <span
            key={token}
            className="inline-flex items-center gap-space-xs rounded-full border border-ds-default bg-ds-elevation-surface px-space-sm py-1 font-(family-name:--font-code) text-ds-body-sm text-ds-default"
          >
            <span
              className={`size-3 rounded-full ${TOKEN_DOTS[(rowIndex * 3 + index) % TOKEN_DOTS.length]}`}
            />
            {token}
          </span>
        ))}
      </div>
    ))}
  </div>
)
