'use client'

import React, { useCallback, useMemo } from 'react'
import * as echarts from 'echarts/core'
import { BarChart as EBarChart } from 'echarts/charts'
import {
  PolarComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useEChart } from '@/hooks'
import { resolveLabeledDatum } from '@/utils'
import type { EChartEvents } from '@/hooks'
import { ChartShell } from '@/components/shell'
import { buildPolarBarOption } from './buildOption'
import type { PolarBarProps } from './types'

export type {
  PolarBarProps,
  PolarBarDatum,
  PolarBarSeries,
  PolarBarOrientation,
  PolarBarPalette,
} from './types'

echarts.use([
  EBarChart,
  PolarComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  CanvasRenderer,
])

export const PolarBar: React.FC<PolarBarProps> = ({
  data = [],
  categories,
  series,
  orientation = 'angular',
  height = 360,
  stacked = false,
  highlightOnHover = false,
  max,
  min,
  showValues = false,
  showTooltip = true,
  showLegend,
  legendPosition = 'top',
  legendIcon,
  legendAlign,
  legendStyle,
  palette = 'brand',
  barRadius = 4,
  roundCap = true,
  startAngle = 90,
  endAngle,
  formatValue = v => String(v),
  labelFormatter,
  loading = false,
  loadingVariant,
  loadingSize,
  loadingColor,
  loadingMask,
  animate = true,
  emptyMessage = 'No data',
  onBarClick,
  onReady,
  className,
  style,
}) => {
  const buildOption = useCallback(
    () =>
      buildPolarBarOption({
        data,
        categories,
        series,
        orientation,
        stacked,
        highlightOnHover,
        max,
        min,
        showValues,
        showTooltip,
        showLegend,
        legendPosition,
        legendIcon,
        legendAlign,
        legendStyle,
        palette,
        barRadius,
        roundCap,
        startAngle,
        endAngle,
        formatValue,
        labelFormatter,
        animate,
        emptyMessage,
      }),
    [
      data,
      categories,
      series,
      orientation,
      stacked,
      highlightOnHover,
      max,
      min,
      showValues,
      showTooltip,
      showLegend,
      legendPosition,
      legendIcon,
      legendAlign,
      legendStyle,
      palette,
      barRadius,
      roundCap,
      startAngle,
      endAngle,
      formatValue,
      labelFormatter,
      animate,
      emptyMessage,
    ]
  )

  const events = useMemo<EChartEvents>(
    () => ({
      click: params => {
        const [datum, index] = resolveLabeledDatum(params, data)
        onBarClick?.(datum, index)
      },
    }),
    [data, onBarClick]
  )

  const { containerRef } = useEChart({
    buildOption,
    events,
    onReady,
  })

  return (
    <ChartShell
      label="Polar bar chart"
      testId="polar-bar-chart"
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

PolarBar.displayName = 'PolarBar'
