import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { VIEWPORT_SIZE_LIMITS } from '@/blocks/playground/_utils/devicePresets'
import {
  clampViewportLength,
  type ViewportSize,
} from '@/blocks/playground/_utils/viewportSize'
import { useViewportResize } from '@/blocks/playground/_hooks/useViewportResize'

export interface ResizeHandlesProps {
  size: ViewportSize
  zoom: number
  onResize: (size: ViewportSize) => void
}

const KEY_STEP = 10
const KEY_LARGE_STEP = 50

const handleBase =
  'absolute z-[7] flex items-center justify-center rounded-full bg-ds-elevation-surface-raised border border-ds-bold text-ds-subtle hover:text-ds-default focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused) focus-visible:outline-offset-2'

const stepFor = (event: React.KeyboardEvent) =>
  event.shiftKey ? KEY_LARGE_STEP : KEY_STEP

export const ResizeHandles: React.FC<ResizeHandlesProps> = ({
  size,
  zoom,
  onResize,
}) => {
  const { handleProps } = useViewportResize({ size, zoom, onResize })

  const onWidthKey = (event: React.KeyboardEvent) => {
    const direction = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!direction) return
    event.preventDefault()
    onResize({
      ...size,
      width: clampViewportLength(size.width + direction * stepFor(event)),
    })
  }

  const onHeightKey = (event: React.KeyboardEvent) => {
    const direction = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!direction) return
    event.preventDefault()
    onResize({
      ...size,
      height: clampViewportLength(size.height + direction * stepFor(event)),
    })
  }

  return (
    <>
      <div
        role="separator"
        tabIndex={0}
        aria-label="Resize viewport width"
        aria-orientation="vertical"
        aria-valuemin={VIEWPORT_SIZE_LIMITS.min}
        aria-valuemax={VIEWPORT_SIZE_LIMITS.max}
        aria-valuenow={size.width}
        aria-valuetext={`${size.width} pixels wide`}
        className={cn(
          handleBase,
          'top-1/2 -right-6 h-12 w-4 -translate-y-1/2 cursor-ew-resize'
        )}
        onKeyDown={onWidthKey}
        {...handleProps('right')}
      >
        <span
          aria-hidden="true"
          className="h-6 w-0.5 rounded-full bg-current"
        />
      </div>
      <div
        role="separator"
        tabIndex={0}
        aria-label="Resize viewport height"
        aria-orientation="horizontal"
        aria-valuemin={VIEWPORT_SIZE_LIMITS.min}
        aria-valuemax={VIEWPORT_SIZE_LIMITS.max}
        aria-valuenow={size.height}
        aria-valuetext={`${size.height} pixels tall`}
        className={cn(
          handleBase,
          'left-1/2 -bottom-6 h-4 w-12 -translate-x-1/2 cursor-ns-resize'
        )}
        onKeyDown={onHeightKey}
        {...handleProps('bottom')}
      >
        <span
          aria-hidden="true"
          className="h-0.5 w-6 rounded-full bg-current"
        />
      </div>
      <div
        aria-hidden="true"
        className={cn(
          handleBase,
          '-right-6 -bottom-6 size-4 cursor-nwse-resize'
        )}
        {...handleProps('corner')}
      />
    </>
  )
}
