'use client'

import React from 'react'
import type { CSSProperties, RefObject } from 'react'
import { cn } from '@clera/ui/utils'
import { ChartLoading, CHART_SURFACE } from '@charts/components/loading'
import type { ChartLoadingProps } from '@charts/utils'

export interface ChartShellProps extends ChartLoadingProps {
  label: string
  testId: string
  containerRef: RefObject<HTMLDivElement | null>
  height?: number | string
  className?: string
  style?: CSSProperties
}

const toCssSize = (value?: number | string) =>
  typeof value === 'number' ? `${value}px` : value

export const ChartShell: React.FC<ChartShellProps> = ({
  label,
  testId,
  containerRef,
  height,
  className,
  style,
  loading = false,
  loadingVariant,
  loadingSize,
  loadingColor,
  loadingMask,
}) => (
  <div
    role="img"
    aria-label={label}
    data-testid={testId}
    className={cn('w-full', className)}
    style={{ position: 'relative', height: toCssSize(height), ...style }}
  >
    <div ref={containerRef} style={CHART_SURFACE} />
    <ChartLoading
      show={loading}
      variant={loadingVariant}
      size={loadingSize}
      color={loadingColor}
      mask={loadingMask}
    />
  </div>
)
ChartShell.displayName = 'ChartShell'
