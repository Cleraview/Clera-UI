import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '../_utils/revealDelay'
import { Stage } from './Stage'

const Frame: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => (
  <span
    className={cn(
      'grid h-28 w-52 gap-1 rounded-lg border border-ds-default bg-ds-elevation-surface-raised p-1 shadow-sm',
      className
    )}
  >
    {children}
  </span>
)

const Block: React.FC<{
  at: number
  className?: string
  style?: React.CSSProperties
}> = ({ at, className, style }) => (
  <span
    className={cn(
      'mp-anim mp-fade block rounded-sm bg-ds-neutral-subtle-pressed',
      className
    )}
    style={{ ...style, ...revealDelay(at) }}
  />
)

export const LayoutPreview: React.FC = () => (
  <Stage>
    <Frame className="grid-cols-[40px_1fr] grid-rows-[14px_1fr_1fr]">
      <Block at={0} className="col-span-2" />
      <Block at={150} className="row-span-2" />
      <Block at={300} className="bg-ds-neutral" />
      <Block at={450} className="bg-ds-neutral" />
    </Frame>
  </Stage>
)

const GRID_ROWS = [
  [4, 4, 4],
  [8, 4],
  [3, 3, 3, 3],
]

export const GridPreview: React.FC = () => (
  <Stage>
    <Frame className="grid-cols-12 grid-rows-3">
      {GRID_ROWS.flatMap((row, r) =>
        row.map((span, i) => (
          <Block
            key={`${r}-${i}`}
            at={r * 200 + i * 80}
            style={{ gridColumn: `span ${span}` }}
          />
        ))
      )}
    </Frame>
  </Stage>
)

export const PanelPreview: React.FC = () => (
  <Stage>
    <Frame className="grid-cols-[1fr_4px_64px] grid-rows-[1fr_28px]">
      <Block at={0} className="bg-ds-neutral" />
      <span className="row-span-2 flex items-center justify-center">
        <span className="h-5 w-1 rounded-full bg-ds-neutral-bold opacity-40" />
      </span>
      <Block at={250} className="row-span-2" />
      <Block at={450} />
    </Frame>
  </Stage>
)
