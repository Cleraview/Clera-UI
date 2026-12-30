import React from 'react'
import { Tooltip } from '@ui/components/tooltip'
import { cn } from '@ui/utils/tailwind'
import { toClassName } from '@/pages/foundations/color/_utils/tokens'
import {
  familyOf,
  hexOf,
  labelContrast,
  tonesByHue,
  usageCount,
} from '@/pages/foundations/color/_utils/palette'
import { CopyCode } from './CopyCode'

interface UsageProps {
  light: string[]
  dark: string[]
  name: string
}

const UsageList: React.FC<{ title: string; tokens: string[] }> = ({
  title,
  tokens,
}) =>
  tokens.length ? (
    <div className="flex flex-col gap-0.5">
      <span className="font-semibold">{title}</span>
      {tokens.slice(0, 12).map(token => (
        <span key={token} className="font-mono text-[11px]">
          {toClassName(token)}
        </span>
      ))}
      {tokens.length > 12 ? <span>and {tokens.length - 12} more</span> : null}
    </div>
  ) : null

export const PaletteUsage: React.FC<UsageProps> = ({ light, dark, name }) => {
  const count = usageCount({ light, dark })
  if (!count)
    return <span className="text-[11px] text-ds-subtlest">Unused</span>
  return (
    <Tooltip
      content={
        <div className="flex max-w-64 flex-col gap-space-sm py-1">
          <UsageList title="Light" tokens={light} />
          <UsageList title="Dark" tokens={dark} />
        </div>
      }
    >
      <button
        type="button"
        aria-label={`${name} backs ${count} tokens`}
        className="cursor-help rounded-sm text-[11px] whitespace-nowrap text-ds-subtle underline decoration-dotted underline-offset-2 hover:text-ds-default focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)"
      >
        {count} {count === 1 ? 'token' : 'tokens'}
      </button>
    </Tooltip>
  )
}

PaletteUsage.displayName = 'PaletteUsage'

export interface PaletteRampProps {
  family: string
  className?: string
}

export const PaletteRamp: React.FC<PaletteRampProps> = ({
  family,
  className,
}) => {
  const data = familyOf(family)
  if (!data) return null
  return (
    <ol
      aria-label={`${family} palette`}
      className={cn(
        'not-prose m-0! grid list-none! grid-cols-4 gap-px overflow-hidden rounded-lg border border-ds-default bg-(--border-color-ds-default) p-0! sm:grid-cols-6 lg:grid-cols-11',
        className
      )}
    >
      {data.steps.map(step => {
        const hex = hexOf(step.value)
        const { ink, ratio } = labelContrast(step.value)
        return (
          <li
            key={step.step}
            className="m-0! flex flex-col bg-ds-elevation-surface"
          >
            <div
              className="flex h-16 items-end justify-between px-1.5 pb-1 text-[11px] font-medium"
              style={{ background: step.value, color: ink }}
              title={`${ratio.toFixed(1)}:1 with ${ink} text`}
            >
              <span aria-hidden style={{ color: ink }}>
                Aa
              </span>
              <span className="tabular-nums" style={{ color: ink }}>
                {ratio.toFixed(1)}
              </span>
            </div>
            <div className="flex flex-col items-start gap-0.5 px-1 py-1.5">
              <span className="px-1 text-ds-label-sm font-semibold text-ds-default">
                {step.step}
              </span>
              <CopyCode value={hex} compact className="px-0.5 text-[11px]" />
              <span className="px-1">
                <PaletteUsage
                  light={step.light}
                  dark={step.dark}
                  name={`${family} ${step.step}`}
                />
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

PaletteRamp.displayName = 'PaletteRamp'

export const StatusTones: React.FC<{ className?: string }> = ({
  className,
}) => (
  <ul
    aria-label="Status tones"
    className={cn(
      'not-prose m-0! grid list-none! grid-cols-2 gap-space-sm p-0! sm:grid-cols-3 lg:grid-cols-4',
      className
    )}
  >
    {tonesByHue().map(tone => {
      const hex = hexOf(tone.value)
      return (
        <li
          key={tone.value}
          className="m-0! flex items-center gap-space-sm rounded-lg border border-ds-default bg-ds-elevation-surface p-1.5"
        >
          <span
            aria-hidden
            className="size-9 shrink-0 rounded-md"
            style={{ background: tone.value }}
          />
          <span className="flex min-w-0 flex-col items-start">
            <CopyCode value={hex} className="text-[11px]" />
            <span className="px-1">
              <PaletteUsage light={tone.light} dark={tone.dark} name={hex} />
            </span>
          </span>
        </li>
      )
    })}
  </ul>
)

StatusTones.displayName = 'StatusTones'
