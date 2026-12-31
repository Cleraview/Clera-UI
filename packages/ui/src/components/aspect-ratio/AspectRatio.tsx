import { forwardRef, type CSSProperties } from 'react'
import { cn } from '@/utils/tailwind'
import type { AspectRatioProps } from './types'
import { aspectRatioStyles } from './styles'

export const AspectRatio = forwardRef<HTMLDivElement, AspectRatioProps>(
  (
    {
      ratio = 'video',
      fit = 'cover',
      rounded = 'none',
      shape = 'rectangle',
      className,
      style,
      ...props
    },
    ref
  ) => {
    const isCustom = typeof ratio === 'number'
    const ratioStyle = isCustom
      ? ({ '--ds-aspect-ratio': ratio } as CSSProperties)
      : undefined

    return (
      <div
        ref={ref}
        {...props}
        style={{ ...ratioStyle, ...style }}
        className={cn(
          aspectRatioStyles({
            ratio: isCustom ? 'custom' : ratio,
            fit,
            rounded,
            shape,
          }),
          className
        )}
      />
    )
  }
)

AspectRatio.displayName = 'AspectRatio'
