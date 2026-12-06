'use client'

import React, { useCallback } from 'react'
import * as echarts from 'echarts/core'
import type { EChartsCoreOption } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  AxisPointerComponent,
  DataZoomComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useEChart } from '@/hooks'
import { ChartShell } from '@/components/shell'
import { buildLinePanelsOption } from './buildOption'
import type { LinePanelsProps } from './types'

export type { LinePanelsProps, LinePanel, LinePanelSeries } from './types'

echarts.use([
  LineChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  AxisPointerComponent,
  DataZoomComponent,
  CanvasRenderer,
])

export const LinePanels: React.FC<LinePanelsProps> = ({
  categories,
  xAxisType = 'category',
  panels,
  height = 420,
  area = false,
  curve = 'straight',
  zoom = false,
  zoomSlider = true,
  xAxisPerPanel = false,
  showTooltip = true,
  axisPointerLabel = true,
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
      buildLinePanelsOption({
        categories,
        xAxisType,
        panels,
        area,
        curve,
        zoom,
        zoomSlider,
        xAxisPerPanel,
        showTooltip,
        axisPointerLabel,
        formatValue,
        formatX,
        animate,
        emptyMessage,
      }) as unknown as EChartsCoreOption,
    [
      categories,
      xAxisType,
      panels,
      area,
      curve,
      zoom,
      zoomSlider,
      xAxisPerPanel,
      showTooltip,
      axisPointerLabel,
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
      label="Stacked line panels chart"
      testId="line-panels-chart"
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

LinePanels.displayName = 'LinePanels'
