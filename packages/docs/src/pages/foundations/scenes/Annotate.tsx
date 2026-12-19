import React from 'react'
import { cn } from '@ui/utils/tailwind'

export const SCENE_WIDTH = 780

export interface SceneCanvasProps {
  children: React.ReactNode
  height: number
  width?: number
  className?: string
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  children,
  height,
  width = SCENE_WIDTH,
  className,
}) => (
  <div
    data-scene=""
    data-theme="light"
    style={{ width, height }}
    className={cn(
      'relative overflow-hidden rounded-xl bg-ds-elevation-surface-sunken font-sans text-ds-default antialiased',
      className
    )}
  >
    {children}
  </div>
)

SceneCanvas.displayName = 'SceneCanvas'

export interface TokenPillProps {
  children: React.ReactNode
  swatch?: string
  swatchClassName?: string
  className?: string
}

export const TokenPill: React.FC<TokenPillProps> = ({
  children,
  swatch,
  swatchClassName,
  className,
}) => (
  <span
    className={cn(
      'inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-ds-neutral px-2.5 py-1 font-mono text-[13px] leading-5 font-normal tracking-normal text-ds-default',
      className
    )}
  >
    {children}
    {swatch || swatchClassName ? (
      <span
        className={cn('size-3.5 shrink-0 rounded-full', swatchClassName)}
        style={swatch ? { background: swatch } : undefined}
      />
    ) : null}
  </span>
)

TokenPill.displayName = 'TokenPill'

export type MarkerSide = 'left' | 'right' | 'top' | 'bottom'

export interface MarkerProps {
  label?: React.ReactNode
  side: MarkerSide
  x?: string
  y?: string
  length?: number
  gap?: number
  swatch?: string
  swatchClassName?: string
  end?: React.ReactNode
}

const anchors: Record<MarkerSide, { x: string; y: string }> = {
  left: { x: '0%', y: '50%' },
  right: { x: '100%', y: '50%' },
  top: { x: '50%', y: '0%' },
  bottom: { x: '50%', y: '100%' },
}

const offsets: Record<MarkerSide, (gap: number) => string> = {
  left: gap => `translateX(-${gap}px)`,
  right: gap => `translateX(${gap}px)`,
  top: gap => `translateY(-${gap}px)`,
  bottom: gap => `translateY(${gap}px)`,
}

const layouts: Record<MarkerSide, string> = {
  left: 'right-[-4px] top-0 -translate-y-1/2 flex-row-reverse items-center',
  right: 'left-[-4px] top-0 -translate-y-1/2 flex-row items-center',
  top: 'bottom-[-4px] left-0 -translate-x-1/2 flex-col-reverse items-center',
  bottom: 'top-[-4px] left-0 -translate-x-1/2 flex-col items-center',
}

export const Marker: React.FC<MarkerProps> = ({
  label,
  side,
  x,
  y,
  length = 40,
  gap = 6,
  swatch,
  swatchClassName,
  end,
}) => {
  const vertical = side === 'top' || side === 'bottom'
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute z-10 size-0"
      style={{
        left: x ?? anchors[side].x,
        top: y ?? anchors[side].y,
        transform: offsets[side](gap),
      }}
    >
      <span className={cn('absolute flex', layouts[side])}>
        <span className="size-2 shrink-0 rounded-full bg-(--text-color-ds-default)" />
        <span
          className="shrink-0 bg-(--text-color-ds-default)"
          style={
            vertical
              ? { width: 2, height: length }
              : { height: 2, width: length }
          }
        />
        {end ?? (
          <TokenPill swatch={swatch} swatchClassName={swatchClassName}>
            {label}
          </TokenPill>
        )}
      </span>
    </span>
  )
}

Marker.displayName = 'Marker'

export interface StepBadgeProps {
  children: React.ReactNode
  className?: string
}

export const StepBadge: React.FC<StepBadgeProps> = ({
  children,
  className,
}) => (
  <span
    className={cn(
      'sb-unstyled inline-flex size-7 items-center justify-center rounded-md bg-(--text-color-ds-default) font-mono text-[13px] font-medium text-ds-inverse',
      className
    )}
  >
    {children}
  </span>
)

StepBadge.displayName = 'StepBadge'
