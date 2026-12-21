'use client'

import { forwardRef, useRef, useState } from 'react'
import { observeResize, useIsomorphicLayoutEffect } from '@/hooks'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '@/utils/tailwind/tailwind'
import { BorderTrace, type Corners, type TracePlacement } from './traces'
import { resolveProgress } from './shared'
import type { ProgressVariant } from './Progress'
import { styles } from './styles'

export interface ProgressBorderProps extends Omit<
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
  'value' | 'max'
> {
  value?: number | null
  max?: number
  variant?: ProgressVariant
  thickness?: number
  radius?: number | Corners
  placement?: TracePlacement
  showTrack?: boolean
  children: React.ReactNode
}

const parseRadius = (raw: string, width: number, height: number) => {
  const first = raw.trim().split(/\s+/)[0] ?? '0'
  const amount = parseFloat(first) || 0
  return first.endsWith('%') ? (amount / 100) * Math.min(width, height) : amount
}

const expandShorthand = (raw: string) => {
  const parts = (raw.split('/')[0] ?? '').trim().split(/\s+/).filter(Boolean)
  const [a = '0', b = a, c = a, d = b] = parts
  return [a, b, c, d]
}

const readCorners = (el: Element): Corners => {
  const style = getComputedStyle(el)
  const { width, height } = el.getBoundingClientRect()
  const [tl, tr, br, bl] = style.borderTopLeftRadius
    ? [
        style.borderTopLeftRadius,
        style.borderTopRightRadius,
        style.borderBottomRightRadius,
        style.borderBottomLeftRadius,
      ]
    : expandShorthand(style.borderRadius)
  return {
    tl: parseRadius(tl, width, height),
    tr: parseRadius(tr, width, height),
    br: parseRadius(br, width, height),
    bl: parseRadius(bl, width, height),
  }
}

const sameCorners = (a: Corners, b: Corners) =>
  a.tl === b.tl && a.tr === b.tr && a.br === b.br && a.bl === b.bl

export const ProgressBorder = forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressBorderProps
>(
  (
    {
      value = null,
      max = 100,
      variant = 'primary',
      thickness = 2,
      radius,
      placement = 'inside',
      showTrack = true,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const wrapperRef = useRef<HTMLDivElement>(null)
    const [corners, setCorners] = useState<Corners>({
      tl: 0,
      tr: 0,
      br: 0,
      bl: 0,
    })
    const { safeMax, indeterminate, current, percent } = resolveProgress(
      value,
      max
    )

    useIsomorphicLayoutEffect(() => {
      if (radius !== undefined) return
      const target = wrapperRef.current?.firstElementChild
      if (!target) return
      const update = () =>
        setCorners(prev => {
          const next = readCorners(target)
          return sameCorners(prev, next) ? prev : next
        })
      update()
      return observeResize(target, update)
    }, [radius, children])

    return (
      <div
        className={cn(styles.border, className)}
        data-testid="progress-border"
      >
        <div ref={wrapperRef} className={styles.borderContent}>
          {children}
        </div>
        <ProgressPrimitive.Root
          ref={ref}
          value={indeterminate ? null : current}
          max={safeMax}
          className={styles.borderMeter}
          {...props}
        >
          <BorderTrace
            percent={indeterminate ? null : percent}
            thickness={thickness}
            variant={variant}
            track={showTrack}
            radius={radius ?? corners}
            placement={placement}
            className={styles.borderSvg}
            testId="progress-border-trace"
          />
        </ProgressPrimitive.Root>
      </div>
    )
  }
)

ProgressBorder.displayName = 'ProgressBorder'
