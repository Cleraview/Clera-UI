'use client'

import React, { useCallback, useMemo } from 'react'
import * as echarts from 'echarts/core'
import { RadarChart } from 'echarts/charts'
import {
  TooltipComponent,
  TitleComponent,
  LegendComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useEChart } from '@/hooks'
import type { EChartEvents } from '@/hooks'
import { ChartShell } from '@/components/shell'
import { buildRadarOption } from './buildOption'
import { resolveSeriesClick } from './helpers'
import type { RadarProps } from './types'

export type {
  RadarProps,
  RadarSeries,
  RadarIndicator,
  RadarVariant,
  RadarPalette,
  RadarShape,
  RadarSeriesClick,
} from './types'

echarts.use([
  RadarChart,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  CanvasRenderer,
])

export const Radar: React.FC<RadarProps> = ({
  indicators,
  series,
  height = 360,
  title,
  subtitle,
  palette = 'categorical',
  shape = 'polygon',
  max,
  radius = '65%',
  area = false,
  lineWidth = 2,
  showSymbol = true,
  symbolSize = 4,
  gridLines = true,
  splitArea = true,
  showTooltip = true,
  showLegend,
  legendPosition = 'top',
  legendIcon,
  legendAlign,
  legendStyle,
  highlightOnHover = false,
  formatValue = v => String(v),
  loading = false,
  loadingVariant,
  loadingSize,
  loadingColor,
  loadingMask,
  animate = true,
  emptyMessage = 'No data',
  onSeriesClick,
  onReady,
  className,
  style,
}) => {
  const buildOption = useCallback(
    () =>
      buildRadarOption({
        indicators,
        series,
        title,
        subtitle,
        palette,
        shape,
        max,
        radius,
        area,
        lineWidth,
        showSymbol,
        symbolSize,
        gridLines,
        splitArea,
        showTooltip,
        showLegend,
        legendPosition,
        legendIcon,
        legendAlign,
        legendStyle,
        highlightOnHover,
        formatValue,
        animate,
        emptyMessage,
      }),
    [
      indicators,
      series,
      title,
      subtitle,
      palette,
      shape,
      max,
      radius,
      area,
      lineWidth,
      showSymbol,
      symbolSize,
      gridLines,
      splitArea,
      showTooltip,
      showLegend,
      legendPosition,
      legendIcon,
      legendAlign,
      legendStyle,
      highlightOnHover,
      formatValue,
      animate,
      emptyMessage,
    ]
  )

  const events = useMemo<EChartEvents>(
    () => ({
      click: params => {
        if (params.componentType !== 'series') return
        onSeriesClick?.(resolveSeriesClick(params))
      },
    }),
    [onSeriesClick]
  )

  const { containerRef } = useEChart({ buildOption, events, onReady })

  return (
    <ChartShell
      label="Radar chart"
      testId="radar-chart"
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

Radar.displayName = 'Radar'
