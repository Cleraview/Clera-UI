import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { KIND, type HookCard } from '@/blocks/landing/previews/hooks/_types'
import { SWAP_AT, Swap } from '@/blocks/landing/previews/hooks/Swap'

export const HookCodeCard: React.FC<{ hook: HookCard }> = ({ hook }) => (
  <Stage>
    <span className="flex w-60 flex-col gap-space-xs rounded-lg border border-ds-default bg-ds-elevation-surface-raised p-space-sm font-(family-name:--font-code) text-ds-label-xs shadow-sm">
      {hook.lines.map((line, lineIndex) => (
        <span
          key={lineIndex}
          className="mp-anim mp-type overflow-hidden whitespace-pre"
          style={revealDelay(lineIndex * 250)}
        >
          {line.map(([kind, text], tokenIndex) => (
            <span key={tokenIndex} className={KIND[kind]}>
              {text}
            </span>
          ))}
        </span>
      ))}
      <span className="mt-1 flex items-center justify-end gap-space-xs border-t border-ds-default pt-space-xs">
        {hook.bar && (
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ds-neutral">
            <span
              className="mp-anim mp-stream block h-full origin-left rounded-full bg-ds-primary-bold"
              style={revealDelay(SWAP_AT)}
            />
          </span>
        )}
        <span className="text-ds-subtle">returns</span>
        <Swap from={hook.from} to={hook.to} />
      </span>
    </span>
  </Stage>
)
