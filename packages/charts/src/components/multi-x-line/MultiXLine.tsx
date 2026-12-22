'use client'

import React, { useCallback } from 'react'
import * as echarts from 'echarts/core'
import type { EChartsCoreOption } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  AxisPointerComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useEChart } from '@charts/hooks'
import { ChartShell } from '@charts/components/shell'
import { buildMultiXLineOption } from './buildOption'
import type { MultiXLineProps } from './types'

echarts.use([
  LineChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  AxisPointerComponent,
  CanvasRenderer,
])

export const MultiXLine: React.FC<MultiXLineProps> = ({
  xAxes,
  yAxis,
  height = 360,
  curve = 'smooth',
  area = false,
  showLegend = true,
  legendIcon,
  legendAlign,
  legendStyle,
  min,
  max,
  showTooltip = true,
  highlightOnHover = true,
  formatValue = v => String(v),
  loading = false,
  loadingVariant,
  loadingSize,
  loadingColor,
  loadingMask,
  animate = true,
  emptyMessage = 'No data',
  onReady,
  className,
  'aria-label': ariaLabel,
  style,
}) => {
  const buildOption = useCallback(
    () =>
      buildMultiXLineOption({
        xAxes,
        curve,
        area,
        showLegend,
        legendIcon,
        legendAlign,
        legendStyle,
        min,
        max,
        yAxis,
        showTooltip,
        highlightOnHover,
        formatValue,
        animate,
        emptyMessage,
      }) as unknown as EChartsCoreOption,
    [
      xAxes,
      curve,
      area,
      showLegend,
      legendIcon,
      legendAlign,
      legendStyle,
      min,
      max,
      yAxis,
      showTooltip,
      highlightOnHover,
      formatValue,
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
      label={ariaLabel ?? 'Multiple x-axis line chart'}
      testId="multi-x-line-chart"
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

MultiXLine.displayName = 'MultiXLine'
