'use client'

import React, { useCallback } from 'react'
import * as echarts from 'echarts/core'
import type { EChartsCoreOption } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  MatrixComponent,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  DataZoomComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useEChart } from '@/hooks'
import { ChartShell } from '@/components/shell'
import { buildLineMatrixOption } from './buildOption'
import type { LineMatrixProps } from './types'

export type { LineMatrixProps, LineMatrixRow, LineMatrixCell } from './types'

echarts.use([
  LineChart,
  MatrixComponent,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  DataZoomComponent,
  CanvasRenderer,
])

export const LineMatrix: React.FC<LineMatrixProps> = ({
  columns,
  rows,
  cells,
  height = 520,
  cornerLabel,
  area = true,
  curve = 'straight',
  colorByTrend = false,
  zoom = false,
  zoomSlider = true,
  showCellLabel = true,
  formatValue = v => String(v),
  formatX,
  loading = false,
  loadingVariant,
  loadingSize,
  loadingColor,
  loadingMask,
  animate = true,
  emptyMessage = 'No data',
  onReady,
  className,
  style,
}) => {
  const buildOption = useCallback(
    () =>
      buildLineMatrixOption({
        columns,
        rows,
        cells,
        cornerLabel,
        area,
        curve,
        colorByTrend,
        zoom,
        zoomSlider,
        showCellLabel,
        formatValue,
        formatX,
        animate,
        emptyMessage,
      }) as unknown as EChartsCoreOption,
    [
      columns,
      rows,
      cells,
      cornerLabel,
      area,
      curve,
      colorByTrend,
      zoom,
      zoomSlider,
      showCellLabel,
      formatValue,
      formatX,
      animate,
      emptyMessage,
    ]
  )

  const { containerRef } = useEChart({
    buildOption,
    onReady,
  })

  return (
    <ChartShell
      label="Line matrix chart"
      testId="line-matrix-chart"
      containerRef={containerRef}
      height={height}
      className={className}
      style={style}
      loading={loading}
      loadingVariant={loadingVariant}
      loadingSize={loadingSize}
      loadingColor={loadingColor}
      loadingMask={loadingMask}
    />
  )
}

LineMatrix.displayName = 'LineMatrix'
