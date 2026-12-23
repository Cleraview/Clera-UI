import type React from 'react'
import { cn } from '@clera/ui/utils'
import { revealDelay } from '~/utils/motion'

const Stage: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => (
  <span
    className={cn(
      'absolute inset-0 flex items-center justify-center p-space-md',
      className
    )}
  >
    {children}
  </span>
)

const Bubble: React.FC<{ mine?: boolean; width: string; at: number }> = ({
  mine,
  width,
  at,
}) => (
  <span
    className={cn(
      'mp-anim mp-rise block h-3.5 rounded-full',
      mine
        ? 'self-end bg-ds-primary-bold'
        : 'self-start bg-ds-neutral-subtle-pressed'
    )}
    style={{ width, ...revealDelay(at) }}
  />
)

const MiniSwitch: React.FC<{ at: number }> = ({ at }) => (
  <span
    className="mp-anim mp-track flex h-3.5 w-6 items-center rounded-full bg-ds-primary-bold p-0.5"
    style={revealDelay(at)}
  >
    <span
      className="mp-anim mp-knob ml-auto size-2.5 rounded-full bg-ds-elevation-surface"
      style={revealDelay(at)}
    />
  </span>
)

export const ButtonPreview: React.FC = () => (
  <Stage className="gap-space-sm">
    <span className="relative">
      <span
        className="mp-anim mp-ring absolute inset-0 rounded-full opacity-0 border-2 border-(--background-color-ds-primary-bold)"
        style={revealDelay(500)}
      />
      <span
        className="mp-anim mp-press relative block rounded-full bg-ds-primary-bold px-space-md py-1.5 text-label-sm text-ds-inverse"
        style={revealDelay(500)}
      >
        Save
      </span>
    </span>
    <span className="rounded-full border border-ds-bold px-space-md py-1.5 text-label-sm text-ds-default">
      Cancel
    </span>
  </Stage>
)

export const SwitchPreview: React.FC = () => (
  <Stage>
    <span
      className="mp-anim mp-track flex h-7 w-12 items-center rounded-full bg-ds-primary-bold p-1"
      style={revealDelay(300)}
    >
      <span
        className="mp-anim mp-knob-lg ml-auto size-5 rounded-full bg-ds-elevation-surface shadow-sm"
        style={revealDelay(300)}
      />
    </span>
  </Stage>
)

export const ToastPreview: React.FC = () => (
  <Stage className="items-end">
    <span
      className="mp-anim mp-rise flex items-center gap-space-xs rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-space-xs text-label-sm text-ds-default shadow-md"
      style={revealDelay(250)}
    >
      <span className="size-2 rounded-full bg-ds-success-bold" />
      Changes saved
    </span>
  </Stage>
)

export const BarPreview: React.FC = () => (
  <Stage className="items-end gap-1.5">
    {[45, 75, 55, 90, 65, 80].map((height, index) => (
      <span
        key={height}
        className="mp-anim mp-grow block w-4 origin-bottom rounded-t-sm bg-ds-primary-bold"
        style={{ height: `${height}%`, ...revealDelay(index * 90) }}
      />
    ))}
  </Stage>
)

export const LinePreview: React.FC = () => (
  <Stage>
    <svg viewBox="0 0 200 100" className="size-full overflow-visible">
      <path
        d="M0 80 L35 60 L70 68 L105 35 L140 45 L175 18 L200 24"
        fill="none"
        stroke="var(--background-color-ds-primary-bold)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="mp-anim mp-draw"
      />
    </svg>
  </Stage>
)

export const DonutPreview: React.FC = () => (
  <Stage>
    <svg viewBox="0 0 42 42" className="size-24 -rotate-90">
      {[
        { value: 0.45, offset: 0, color: 'var(--chart-ds-categorical-1)' },
        { value: 0.3, offset: 0.45, color: 'var(--chart-ds-categorical-2)' },
        { value: 0.25, offset: 0.75, color: 'var(--chart-ds-categorical-3)' },
      ].map((slice, index) => (
        <circle
          key={slice.color}
          cx="21"
          cy="21"
          r="15.9"
          fill="none"
          stroke={slice.color}
          strokeWidth="6"
          pathLength={1}
          strokeDasharray={`${slice.value} 1`}
          strokeDashoffset={-slice.offset}
          className="mp-anim mp-fade"
          style={revealDelay(index * 180)}
        />
      ))}
    </svg>
  </Stage>
)

export const ChatPreview: React.FC = () => (
  <Stage>
    <span className="flex w-full flex-col gap-2">
      <Bubble width="60%" at={0} />
      <Bubble mine width="45%" at={350} />
      <Bubble width="70%" at={700} />
      <span
        className="mp-anim mp-rise flex gap-1 self-start"
        style={revealDelay(1050)}
      >
        {[0, 1, 2].map(dot => (
          <span
            key={dot}
            className="mp-dot size-1.5 rounded-full bg-ds-neutral-bold"
            style={revealDelay(dot * 150)}
          />
        ))}
      </span>
    </span>
  </Stage>
)

export const PromptPreview: React.FC = () => (
  <Stage>
    <span className="flex w-full items-center gap-space-xs rounded-lg border border-ds-default bg-ds-elevation-surface p-space-xs shadow-sm">
      <span className="flex flex-1 items-center overflow-hidden">
        <span
          className="mp-anim mp-type block overflow-hidden text-body-sm whitespace-nowrap text-ds-default"
          style={revealDelay(200)}
        >
          Summarize this week
        </span>
        <span className="mp-caret ml-0.5 h-4 w-px bg-ds-neutral-bold" />
      </span>
      <span className="flex size-6 items-center justify-center rounded-full bg-ds-primary-bold text-ds-inverse">
        <svg viewBox="0 0 16 16" className="size-3">
          <path
            d="M8 13V3M3.5 7.5 8 3l4.5 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </span>
  </Stage>
)

export const StreamPreview: React.FC = () => (
  <Stage>
    <span className="flex w-full flex-col gap-2">
      {[92, 78, 85, 40].map((width, index) => (
        <span
          key={width}
          className="mp-anim mp-stream block h-2.5 origin-left rounded-full bg-ds-neutral-subtle-pressed"
          style={{ width: `${width}%`, ...revealDelay(index * 300) }}
        />
      ))}
    </span>
  </Stage>
)

export const DashboardPreview: React.FC = () => (
  <Stage className="items-stretch gap-1.5 p-space-sm">
    <span className="w-8 rounded-sm bg-ds-neutral-subtle-pressed" />
    <span className="flex flex-1 flex-col gap-1.5">
      <span className="flex gap-1.5">
        {[0, 1, 2].map(card => (
          <span
            key={card}
            className="mp-anim mp-rise h-6 flex-1 rounded-sm border border-ds-default bg-ds-elevation-surface"
            style={revealDelay(card * 120)}
          />
        ))}
      </span>
      <span className="flex flex-1 items-end gap-1 rounded-sm border border-ds-default bg-ds-elevation-surface p-1.5">
        {[40, 65, 50, 80, 60, 90, 70].map((height, index) => (
          <span
            key={height}
            className="mp-anim mp-grow block flex-1 origin-bottom rounded-t-[2px] bg-ds-primary-bold"
            style={{ height: `${height}%`, ...revealDelay(300 + index * 70) }}
          />
        ))}
      </span>
    </span>
  </Stage>
)

export const SettingsPreview: React.FC = () => (
  <Stage>
    <span className="flex w-full flex-col divide-y divide-ds-default rounded-md border border-ds-default bg-ds-elevation-surface">
      {[0, 1, 2].map(row => (
        <span
          key={row}
          className="flex items-center justify-between px-space-sm py-1.5"
        >
          <span
            className="h-2 rounded-full bg-ds-neutral-subtle-pressed"
            style={{ width: `${50 - row * 8}%` }}
          />
          <MiniSwitch at={250 + row * 300} />
        </span>
      ))}
    </span>
  </Stage>
)

export const AssistantPreview: React.FC = () => (
  <Stage className="items-stretch gap-1.5 p-space-sm">
    <span className="flex w-10 flex-col gap-1 rounded-sm bg-ds-neutral-subtle p-1">
      {[0, 1, 2].map(item => (
        <span
          key={item}
          className="h-1.5 rounded-full bg-ds-neutral-subtle-pressed"
        />
      ))}
    </span>
    <span className="flex flex-1 flex-col justify-between rounded-sm border border-ds-default bg-ds-elevation-surface p-1.5">
      <span className="flex flex-col gap-1.5">
        <Bubble mine width="50%" at={0} />
        <Bubble width="80%" at={400} />
        <Bubble width="55%" at={700} />
      </span>
      <span className="h-3 rounded-full border border-ds-default" />
    </span>
  </Stage>
)
