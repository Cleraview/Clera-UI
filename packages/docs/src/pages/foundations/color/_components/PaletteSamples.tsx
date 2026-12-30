import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { chartVar } from '@/pages/foundations/color/_utils/chartVar'

export interface ColorStripProps {
  colors: { token: string; label?: string }[]
  className?: string
}

export const ColorStrip: React.FC<ColorStripProps> = ({
  colors,
  className,
}) => (
  <ol
    className={cn(
      'not-prose m-0! grid list-none! gap-space-xs p-0!',
      className
    )}
    style={{ gridTemplateColumns: `repeat(${colors.length}, minmax(0, 1fr))` }}
  >
    {colors.map(({ token, label }) => (
      <li key={token} className="m-0! flex min-w-0 flex-col gap-1">
        <span
          aria-hidden
          className="h-10 rounded-md"
          style={{ background: chartVar(token) }}
        />
        <span className="truncate font-mono text-[11px] text-ds-subtle">
          {label ?? token}
        </span>
      </li>
    ))}
  </ol>
)

ColorStrip.displayName = 'ColorStrip'

export interface ChartPanelProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}

export const ChartPanel: React.FC<ChartPanelProps> = ({
  title,
  description,
  children,
  className,
}) => (
  <figure
    className={cn(
      'not-prose m-0! flex flex-col gap-space-sm rounded-xl border border-ds-default bg-ds-elevation-surface p-space-lg',
      className
    )}
  >
    <figcaption className="flex flex-col">
      <span className="text-ds-label-md text-ds-default">{title}</span>
      {description ? (
        <span className="text-ds-body-sm text-ds-subtle">{description}</span>
      ) : null}
    </figcaption>
    {children}
  </figure>
)

ChartPanel.displayName = 'ChartPanel'

export const ACCENT_HUES = [
  'lime',
  'red',
  'orange',
  'yellow',
  'green',
  'teal',
  'blue',
  'violet',
  'magenta',
  'gray',
]

const ACCENT_LEVELS = ['subtlest', 'subtler', 'subtle', 'bolder']

export const AccentGrid: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('not-prose overflow-x-auto', className)}>
    <table className="m-0! w-full min-w-[560px] border-collapse text-left">
      <thead>
        <tr className="text-ds-label-sm text-ds-subtle">
          <th className="py-space-xs pr-space-sm font-medium">Hue</th>
          {ACCENT_LEVELS.map(level => (
            <th
              key={level}
              className="px-1 py-space-xs font-mono text-[11px] font-normal"
            >
              {level}
            </th>
          ))}
          <th className="py-space-xs pl-space-sm font-medium">Text</th>
        </tr>
      </thead>
      <tbody>
        {ACCENT_HUES.map(hue => (
          <tr key={hue}>
            <td className="py-1 pr-space-sm text-ds-label-sm text-ds-default capitalize">
              {hue}
            </td>
            {ACCENT_LEVELS.map(level => (
              <td key={level} className="px-1 py-1">
                <span
                  aria-label={`bg-ds-accent-${hue}-${level}`}
                  role="img"
                  className="block h-8 rounded-md"
                  style={{
                    background: `var(--background-color-ds-accent-${hue}-${level})`,
                  }}
                />
              </td>
            ))}
            <td className="py-1 pl-space-sm">
              <span
                className="inline-flex h-6 items-center rounded-sm px-2 text-ds-label-sm whitespace-nowrap"
                style={{
                  background: `var(--background-color-ds-accent-${hue}-subtler)`,
                  color: `var(--text-color-ds-accent-${hue}-bolder)`,
                }}
              >
                {hue === 'gray' ? 'Archived' : 'Workspace'}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

AccentGrid.displayName = 'AccentGrid'
