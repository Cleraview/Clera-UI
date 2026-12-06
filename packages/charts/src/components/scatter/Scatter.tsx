'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import * as echarts from 'echarts/core'
import {
  ScatterChart as EScatterChart,
  CustomChart,
  LineChart,
  BarChart,
} from 'echarts/charts'
import { UniversalTransition } from 'echarts/features'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  MarkLineComponent,
  TimelineComponent,
  AxisPointerComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useEChart } from '@/hooks'
import type { EChartEvents } from '@/hooks'
import { ChartShell } from '@/components/shell'
import {
  buildScatterOption,
  panelCountOf,
  computePanelLayout,
} from './buildOption'
import { resolvePoint } from './helpers'
import type { ScatterProps, ScatterView } from './types'

export type {
  ScatterProps,
  ScatterSeries,
  ScatterPoint,
  ScatterVariant,
  ScatterPalette,
  ScatterXAxis,
  ScatterYAxis,
  ScatterTrendLine,
  ScatterRegression,
  ScatterPointClick,
  ScatterBoundary,
  ScatterStep,
  ScatterAggregate,
  ScatterView,
} from './types'

echarts.use([
  EScatterChart,
  CustomChart,
  LineChart,
  BarChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  MarkLineComponent,
  TimelineComponent,
  AxisPointerComponent,
  UniversalTransition,
  CanvasRenderer,
])

export const Scatter: React.FC<ScatterProps> = ({
  series = [],
  height = 360,
  title,
  subtitle,
  showCrosshair = false,
  palette = 'categorical',
  symbolSize = 10,
  xAxis,
  yAxis,
  columns = 2,
  gridLines = true,
  showTooltip = true,
  showLegend,
  legendPosition = 'top',
  legendIcon,
  legendAlign,
  legendStyle,
  steps,
  autoPlay = false,
  playInterval = 2500,
  highlightOnHover = false,
  aggregate,
  view = 'scatter',
  autoToggle = false,
  holdDuration = 1500,
  transitionDuration = 1000,
  formatValue = v => String(v),
  loading = false,
  loadingVariant,
  loadingSize,
  loadingColor,
  loadingMask,
  animate = true,
  emptyMessage = 'No data',
  onPointClick,
  onReady,
  className,
  style,
}) => {
  const panelCount = useMemo(() => panelCountOf(series), [series])
  const multiPanel = panelCount > 0

  // When `autoToggle` is on, the component drives the scatter↔bar view itself
  // on a timer, re-armed after each flip so the hold always begins once the
  // morph (transitionDuration) has finished, not while it's still animating.
  const cycling = Boolean(autoToggle && aggregate)
  const [autoView, setAutoView] = useState<ScatterView>(view)
  useEffect(() => {
    if (!cycling) return
    const id = setTimeout(
      () => setAutoView(v => (v === 'scatter' ? 'bar' : 'scatter')),
      transitionDuration + holdDuration
    )
    return () => clearTimeout(id)
  }, [cycling, autoView, transitionDuration, holdDuration])
  const effectiveView = cycling ? autoView : view

  const buildOption = useCallback(
    (ctx: { width: number }) =>
      buildScatterOption({
        series,
        title,
        subtitle,
        showCrosshair,
        palette,
        symbolSize,
        xAxis,
        yAxis,
        columns,
        width: ctx.width,
        gridLines,
        showTooltip,
        showLegend,
        legendPosition,
        legendIcon,
        legendAlign,
        legendStyle,
        steps,
        autoPlay,
        playInterval,
        highlightOnHover,
        aggregate,
        view: effectiveView,
        transitionDuration,
        formatValue,
        animate,
        emptyMessage,
      }),
    [
      series,
      title,
      subtitle,
      showCrosshair,
      palette,
      symbolSize,
      xAxis,
      yAxis,
      columns,
      gridLines,
      showTooltip,
      showLegend,
      legendPosition,
      legendIcon,
      legendAlign,
      legendStyle,
      steps,
      autoPlay,
      playInterval,
      highlightOnHover,
      aggregate,
      effectiveView,
      transitionDuration,
      formatValue,
      animate,
      emptyMessage,
    ]
  )

  const events = useMemo<EChartEvents>(
    () => ({
      click: params => {
        if (params.componentType !== 'series') return
        onPointClick?.(resolvePoint(params))
      },
    }),
    [onPointClick]
  )

  const { containerRef, width } = useEChart({
    buildOption,
    events,
    onReady,
    rebuildOnResize: multiPanel,
  })

  const resolvedHeight = multiPanel
    ? computePanelLayout(panelCount, columns, width, Boolean(title)).height
    : height

  return (
    <ChartShell
      label="Scatter chart"
      testId="scatter-chart"
      containerRef={containerRef}
      height={resolvedHeight}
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

Scatter.displayName = 'Scatter'
