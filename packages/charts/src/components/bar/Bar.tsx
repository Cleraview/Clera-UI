'use client'

import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import * as echarts from 'echarts/core'
import type { ECharts } from 'echarts/core'
import { BarChart as EBarChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  MarkLineComponent,
  MarkPointComponent,
  DataZoomComponent,
  BrushComponent,
  ToolboxComponent,
  GraphicComponent,
} from 'echarts/components'
import { AxisBreak } from 'echarts/features'
import { CanvasRenderer } from 'echarts/renderers'
import { cn } from '@clera/ui/utils'
import { readThemeColors, resolveLabeledDatum } from '@/utils'
import { useEChart } from '@/hooks'
import type { EChartEvents } from '@/hooks'
import { ChartShell } from '@/components/shell'
import { buildBarOption, getBarCategories } from './buildOption'
import type { BarProps } from './types'

export type {
  BarProps,
  BarDatum,
  BarSeries,
  BarVariant,
  BarPalette,
  BarSort,
  BarReferenceLine,
} from './types'

echarts.use([
  EBarChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  MarkLineComponent,
  MarkPointComponent,
  DataZoomComponent,
  BrushComponent,
  ToolboxComponent,
  GraphicComponent,
  AxisBreak,
  CanvasRenderer,
])

const COLLAPSE_BTN_NAME = 'cleraCollapseAxisBreak'

export const Bar: React.FC<BarProps> = ({
  data = [],
  categories,
  series,
  max,
  min,
  showValues = true,
  formatValue = v => String(v),
  direction = 'horizontal',
  height = 300,
  showTooltip = true,
  tooltipTrigger = 'item',
  axisPointerLabel = true,
  showValueAxis = false,
  showLegend,
  legendPosition = 'top',
  legendIcon,
  legendAlign,
  legendStyle,
  stacked = false,
  stackMode = 'normal',
  highlightOnHover = false,
  showTrack = false,
  trackColor,
  gridLines,
  palette = 'brand',
  barRadius = 4,
  barWidth,
  sort = 'none',
  referenceLine,
  markPoints = [],
  axisBreaks = [],
  axisBreakExpandable = true,
  axisBreakCollapse,
  zoom = false,
  zoomSlider = true,
  selectable = false,
  axisLabelRotate = 0,
  xAxis,
  yAxis,
  xAxisLabel,
  loading = false,
  loadingVariant,
  loadingSize,
  loadingColor,
  loadingMask,
  animate = true,
  emptyMessage = 'No data',
  onBarClick,
  onBarHover,
  onBarLeave,
  onBrushSelect,
  onReady,
  className,
  style,
}) => {
  const isHorizontal = direction === 'horizontal'

  const buildOption = useCallback(
    () =>
      buildBarOption({
        data,
        categories,
        series,
        max,
        min,
        isHorizontal,
        showValues,
        formatValue,
        showTooltip,
        tooltipTrigger,
        axisPointerLabel,
        showValueAxis,
        showLegend,
        legendPosition,
        legendIcon,
        legendAlign,
        legendStyle,
        stacked,
        stackMode,
        highlightOnHover,
        showTrack,
        trackColor,
        gridLines,
        palette,
        barRadius,
        barWidth,
        sort,
        referenceLine,
        markPoints,
        axisBreaks,
        axisBreakExpandable,
        zoom,
        zoomSlider,
        selectable,
        axisLabelRotate,
        xAxis,
        yAxis,
        xAxisLabel,
        animate,
        emptyMessage,
      }),
    [
      data,
      categories,
      series,
      max,
      min,
      isHorizontal,
      showValues,
      formatValue,
      showTooltip,
      tooltipTrigger,
      axisPointerLabel,
      showValueAxis,
      showLegend,
      legendPosition,
      legendIcon,
      legendAlign,
      legendStyle,
      stacked,
      stackMode,
      highlightOnHover,
      showTrack,
      trackColor,
      gridLines,
      palette,
      barRadius,
      barWidth,
      sort,
      referenceLine,
      markPoints,
      axisBreaks,
      axisBreakExpandable,
      zoom,
      zoomSlider,
      selectable,
      axisLabelRotate,
      xAxis,
      yAxis,
      xAxisLabel,
      animate,
      emptyMessage,
    ]
  )

  const chartRef = useRef<ECharts | null>(null)
  const handleReady = useCallback(
    (chart: ECharts) => {
      chartRef.current = chart
      onReady?.(chart)
    },
    [onReady]
  )

  const events = useMemo<EChartEvents>(
    () => ({
      click: params => {
        if (params.name === COLLAPSE_BTN_NAME) {
          chartRef.current?.dispatchAction({
            type: 'collapseAxisBreak',
            [isHorizontal ? 'xAxisIndex' : 'yAxisIndex']: 0,
            breaks: axisBreaks,
          })
          return
        }
        const [datum, index] = resolveLabeledDatum(params, data)
        onBarClick?.(datum, index)
      },
      axisbreakchanged: params => {
        const expanded = (params.breaks ?? []).some(b => b.isExpanded)
        const text = axisBreakCollapse?.text ?? 'Collapse breaks'
        const fontSize = axisBreakCollapse?.textStyle?.fontSize ?? 11
        const fontWeight = axisBreakCollapse?.textStyle?.fontWeight ?? 'bold'
        const paddingX = axisBreakCollapse?.buttonStyle?.paddingX ?? 12
        const [left, top] = axisBreakCollapse?.offset ?? [8, 8]
        const height = fontSize + 12
        const width = Math.round(text.length * fontSize * 0.6) + paddingX * 2
        const theme = readThemeColors()

        chartRef.current?.setOption({
          graphic: [
            {
              id: COLLAPSE_BTN_NAME,
              type: 'group',
              name: COLLAPSE_BTN_NAME,
              ignore: !expanded,
              left,
              top,
              z: 100,
              children: [
                {
                  type: 'rect',
                  name: COLLAPSE_BTN_NAME,
                  shape: {
                    x: 0,
                    y: 0,
                    width,
                    height,
                    r: axisBreakCollapse?.buttonStyle?.borderRadius ?? 4,
                  },
                  style: {
                    fill: axisBreakCollapse?.buttonStyle?.fill ?? theme.surface,
                    stroke:
                      axisBreakCollapse?.buttonStyle?.stroke ?? theme.border,
                    lineWidth: 1,
                  },
                },
                {
                  type: 'text',
                  silent: true,
                  style: {
                    text,
                    x: width / 2,
                    y: height / 2,
                    align: 'center',
                    verticalAlign: 'middle',
                    fontSize,
                    fontWeight,
                    fill: axisBreakCollapse?.textStyle?.color ?? theme.text,
                  },
                },
              ],
            },
          ],
        })
      },
      mouseover: params => {
        if (params.componentType !== 'series') return
        const [datum, index] = resolveLabeledDatum(params, data)
        onBarHover?.(datum, index)
      },
      mouseout: () => onBarLeave?.(),
      brushselected: params => {
        if (!onBrushSelect) return
        const selected = params.batch?.[0]?.selected ?? []
        const indices = Array.from(
          new Set(selected.flatMap(s => s.dataIndex ?? []))
        )
        const display = getBarCategories({
          data,
          categories,
          series,
          sort,
          isHorizontal,
        })
        const labels = indices
          .map(i => display[i])
          .filter((label): label is string => Boolean(label))
        onBrushSelect({ indices, labels })
      },
    }),
    [
      data,
      categories,
      series,
      sort,
      isHorizontal,
      axisBreaks,
      axisBreakCollapse,
      onBarClick,
      onBarHover,
      onBarLeave,
      onBrushSelect,
    ]
  )

  const { containerRef } = useEChart({
    buildOption,
    events,
    onReady: handleReady,
  })

  useEffect(() => {
    const el = containerRef.current
    if (!el || !zoom) return
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY >= 0) return
      const opt = chartRef.current?.getOption() as
        | {
            dataZoom?: Array<{
              type?: string
              start?: number
              end?: number
              minSpan?: number
            }>
          }
        | undefined
      const atMin = (opt?.dataZoom ?? []).some(
        d =>
          d.type === 'inside' &&
          (d.end ?? 100) - (d.start ?? 0) <= (d.minSpan ?? 0) + 0.1
      )
      if (atMin) {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    el.addEventListener('wheel', onWheel, { capture: true, passive: false })
    return () => el.removeEventListener('wheel', onWheel, { capture: true })
  }, [zoom, containerRef])

  return (
    <ChartShell
      label="Bar chart"
      testId="bar-chart"
      containerRef={containerRef}
      height={height}
      className={cn(
        zoom && '[&_canvas]:!cursor-grab active:[&_canvas]:!cursor-grabbing',
        className
      )}
      style={style}
      loading={loading}
      loadingVariant={loadingVariant}
      loadingSize={loadingSize}
      loadingColor={loadingColor}
      loadingMask={loadingMask}
    />
  )
}

Bar.displayName = 'Bar'
