import type { CSSProperties } from 'react'
import type { ECharts } from 'echarts/core'
import type { ChartLoadingProps } from './loading'

export interface BaseChartProps extends ChartLoadingProps {
  height?: number | string
  animate?: boolean
  emptyMessage?: string
  onReady?: (chart: ECharts) => void
  className?: string
  style?: CSSProperties
  'aria-label'?: string
}
