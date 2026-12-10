'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { cn } from '@/utils/tailwind/tailwind'
import { strokeVariants, type StrokeVariant } from './shared'

export interface Corners {
  tl: number
  tr: number
  br: number
  bl: number
}

export type TracePlacement = 'center' | 'inside'

const traceStyles = {
  svg: 'pointer-events-none overflow-visible fill-none',
  track: 'stroke-(--border-color-ds-default)',
  value:
    '[stroke-linecap:round] transition-[stroke-dasharray] duration-300 ease-out',
  spin: 'animate-spin motion-reduce:animate-none',
  run: 'animate-[progress-trace_1.6s_linear_infinite] motion-reduce:animate-none',
}

const toCorners = (radius: number | Corners): Corners =>
  typeof radius === 'number'
    ? { tl: radius, tr: radius, br: radius, bl: radius }
    : radius

export const borderPath = (
  width: number,
  height: number,
  radius: number | Corners,
  inset = 0
) => {
  const w = width - inset * 2
  const h = height - inset * 2
  const limit = Math.max(Math.min(w, h) / 2, 0)
  const fit = (r: number) => Math.min(Math.max(r - inset, 0), limit)
  const corners = toCorners(radius)
  const tl = fit(corners.tl)
  const tr = fit(corners.tr)
  const br = fit(corners.br)
  const bl = fit(corners.bl)
  const x = (v: number) => +(v + inset).toFixed(2)
  const y = x
  return [
    `M ${x(w / 2)} ${y(0)}`,
    `H ${x(w - tr)}`,
    `A ${tr} ${tr} 0 0 1 ${x(w)} ${y(tr)}`,
    `V ${y(h - br)}`,
    `A ${br} ${br} 0 0 1 ${x(w - br)} ${y(h)}`,
    `H ${x(bl)}`,
    `A ${bl} ${bl} 0 0 1 ${x(0)} ${y(h - bl)}`,
    `V ${y(tl)}`,
    `A ${tl} ${tl} 0 0 1 ${x(tl)} ${y(0)}`,
    'Z',
  ].join(' ')
}

const useSize = <T extends Element>() => {
  const ref = useRef<T>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const update = () => {
      const rect = el.getBoundingClientRect()
      setSize(prev =>
        prev.width === rect.width && prev.height === rect.height
          ? prev
          : { width: rect.width, height: rect.height }
      )
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, size] as const
}

interface TraceProps {
  percent: number | null
  thickness: number
  variant?: StrokeVariant
  track?: boolean
  className?: string
  testId?: string
}

const dash = (percent: number | null, indeterminate: string) =>
  percent === null ? indeterminate : `${percent} 100`

export const CircleTrace = ({
  percent,
  thickness,
  variant = 'primary',
  track = true,
  size,
  className,
  testId,
}: TraceProps & { size?: number }) => {
  const r = size ? (size - thickness) / 2 : '50%'
  const center = size ? size / 2 : '50%'
  const showValue = percent === null || percent > 0
  return (
    <svg
      className={cn(
        traceStyles.svg,
        '-rotate-90',
        percent === null && traceStyles.spin,
        className
      )}
      viewBox={size ? `0 0 ${size} ${size}` : undefined}
      data-testid={testId}
      aria-hidden="true"
    >
      {track && (
        <circle
          cx={center}
          cy={center}
          r={r}
          pathLength={100}
          strokeWidth={thickness}
          className={traceStyles.track}
        />
      )}
      {showValue && (
        <circle
          cx={center}
          cy={center}
          r={r}
          pathLength={100}
          strokeWidth={thickness}
          strokeDasharray={dash(percent, '25 100')}
          className={cn(traceStyles.value, strokeVariants[variant])}
          data-trace-value
        />
      )}
    </svg>
  )
}

export const BorderTrace = ({
  percent,
  thickness,
  variant = 'primary',
  track = true,
  radius,
  placement = 'center',
  className,
  testId,
}: TraceProps & { radius: number | Corners; placement?: TracePlacement }) => {
  const [ref, { width, height }] = useSize<SVGSVGElement>()
  const inset = placement === 'inside' ? thickness / 2 : 0
  const measured = width > 0 && height > 0
  const corners = toCorners(radius)
  const shape = (
    props: React.SVGProps<SVGPathElement & SVGRectElement>,
    isValue = false
  ) =>
    measured ? (
      <path
        d={borderPath(width, height, corners, inset)}
        data-trace-value={isValue || undefined}
        {...props}
      />
    ) : (
      <rect
        width="100%"
        height="100%"
        rx={corners.tl}
        data-trace-value={isValue || undefined}
        {...props}
      />
    )
  const showValue = percent === null || percent > 0

  return (
    <svg
      ref={ref}
      className={cn(traceStyles.svg, className)}
      data-testid={testId}
      data-radius={corners.tl}
      aria-hidden="true"
    >
      {track &&
        shape({
          pathLength: 100,
          strokeWidth: thickness,
          className: traceStyles.track,
        })}
      {showValue &&
        shape(
          {
            pathLength: 100,
            strokeWidth: thickness,
            strokeDasharray: dash(percent, '20 80'),
            className: cn(
              traceStyles.value,
              strokeVariants[variant],
              percent === null && traceStyles.run
            ),
          },
          true
        )}
    </svg>
  )
}
