import React from 'react'
import type { ContrastResult } from '@tokens/contrast'
import { Tooltip } from '@ui/components/tooltip'
import { cn } from '@ui/utils/tailwind'
import { toClassName } from '@/pages/foundations/color/_utils/tokens'

export interface ContrastBadgeProps {
  result?: ContrastResult
  exemption?: string
}

export const describeResult = (result: ContrastResult) =>
  `${result.theme === 'dark' ? 'Dark' : 'Light'} theme. ${toClassName(result.foreground)} on ${toClassName(result.background)}: ${result.ratio.toFixed(2)}:1, needs ${result.min}:1 for ${result.kind === 'text' ? 'text' : 'icons and borders'}`

export const ContrastBadge: React.FC<ContrastBadgeProps> = ({
  result,
  exemption,
}) => {
  if (!result)
    return exemption ? (
      <Tooltip content={exemption}>
        <span
          tabIndex={0}
          className="inline-flex rounded-sm bg-ds-neutral px-1.5 text-label-xs text-ds-subtle"
        >
          Exempt
        </span>
      </Tooltip>
    ) : null

  return (
    <Tooltip content={describeResult(result)}>
      <span
        tabIndex={0}
        aria-label={`${result.pass ? 'Passes' : 'Fails'}. ${describeResult(result)}`}
        className={cn(
          'inline-flex items-center gap-1 rounded-sm px-1.5 text-label-xs font-semibold tabular-nums',
          result.pass
            ? 'bg-ds-success text-ds-success'
            : 'bg-ds-destructive text-ds-destructive'
        )}
      >
        {result.ratio.toFixed(1)}:1
        <span aria-hidden>{result.pass ? 'AA' : 'Fail'}</span>
      </span>
    </Tooltip>
  )
}

ContrastBadge.displayName = 'ContrastBadge'
