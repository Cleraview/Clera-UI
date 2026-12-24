import type React from 'react'
import { FiCheckCircle, FiInfo } from 'react-icons/fi'
import { revealDelay } from '../_utils/revealDelay'
import { Line, Panel, Stage } from './Stage'

export const AlertPreview: React.FC = () => (
  <Stage>
    <span
      className="mp-anim mp-rise flex w-52 items-start gap-space-xs rounded-lg bg-ds-info p-space-sm"
      style={revealDelay(200)}
    >
      <FiInfo className="mt-px size-4 shrink-0 text-ds-info" />
      <span className="flex flex-1 flex-col gap-1.5">
        <Line width="55%" className="bg-ds-neutral-bold" />
        <Line width="90%" />
      </span>
    </span>
  </Stage>
)

export const ToastPreview: React.FC = () => (
  <Stage className="items-end justify-end">
    <Panel
      className="mp-anim mp-rise w-48 flex-row items-center gap-space-xs p-space-sm"
      style={revealDelay(250)}
    >
      <FiCheckCircle className="size-4 shrink-0 text-ds-success" />
      <span className="flex flex-1 flex-col gap-1.5">
        <Line width="60%" className="bg-ds-neutral-bold" />
        <Line width="85%" />
      </span>
    </Panel>
  </Stage>
)

const BADGES = [
  { label: 'Beta', className: 'bg-ds-warning-bold text-ds-warning-inverse' },
  { label: 'Done', className: 'bg-ds-success-bold text-ds-inverse' },
  { label: 'Info', className: 'bg-ds-info-bold text-ds-inverse' },
  { label: '12', className: 'bg-ds-destructive-bold text-ds-inverse' },
]

export const BadgePreview: React.FC = () => (
  <Stage className="gap-space-xs">
    {BADGES.map((badge, i) => (
      <span
        key={badge.label}
        className={`mp-anim mp-rise rounded-full px-2 py-0.5 text-label-xs font-semibold ${badge.className}`}
        style={revealDelay(i * 150)}
      >
        {badge.label}
      </span>
    ))}
  </Stage>
)

export const ProgressBarPreview: React.FC = () => (
  <Stage className="flex-col gap-space-xs">
    <span className="flex w-48 justify-between">
      <Line width="35%" />
      <span className="text-label-xs text-ds-subtle">64%</span>
    </span>
    <span className="h-2 w-48 overflow-hidden rounded-full bg-ds-neutral">
      <span
        className="mp-anim mp-stream block h-full w-[64%] origin-left rounded-full bg-ds-primary-bold"
        style={revealDelay(200)}
      />
    </span>
  </Stage>
)

export const ProgressBorderPreview: React.FC = () => (
  <Stage>
    <span className="relative">
      <svg
        className="absolute -inset-1 size-[calc(100%+8px)]"
        viewBox="0 0 136 48"
        fill="none"
        aria-hidden
      >
        <rect
          x="1.5"
          y="1.5"
          width="133"
          height="45"
          rx="12"
          pathLength={1}
          className="mp-anim mp-draw stroke-(--background-color-ds-primary-bold)"
          strokeWidth="3"
        />
      </svg>
      <span className="flex h-10 w-32 items-center justify-center rounded-lg bg-ds-elevation-surface-raised text-label-sm text-ds-default">
        Uploading
      </span>
    </span>
  </Stage>
)

export const ProgressCirclePreview: React.FC = () => (
  <Stage>
    <span className="relative flex size-20 items-center justify-center">
      <svg
        className="absolute inset-0 -rotate-90"
        viewBox="0 0 40 40"
        aria-hidden
      >
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          strokeWidth="4"
          className="stroke-(--background-color-ds-neutral)"
        />
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength={1}
          style={{ strokeDasharray: '0.72 1' }}
          className="mp-anim mp-draw stroke-(--background-color-ds-primary-bold)"
        />
      </svg>
      <span className="text-label-sm font-semibold text-ds-default">72%</span>
    </span>
  </Stage>
)
