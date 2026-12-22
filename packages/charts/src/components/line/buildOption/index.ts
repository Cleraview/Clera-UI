import {
  prefersReducedMotion,
  buildLegendOption,
  readThemeColors,
  buildEmptyOption,
} from '@charts/utils'
import { createLineContext } from './context'
import { buildLineSeries } from './series'
import { buildThresholdVisualMap } from './annotations'
import { buildLineAxes } from './axes'
import {
  buildLineDataZoom,
  buildLineToolbox,
  buildLineTooltip,
} from './interaction'
import type { BuildLineOptionParams } from './params'

export type { BuildLineOptionParams } from './params'

export function buildLineOption(params: BuildLineOptionParams) {
  const theme = readThemeColors()
  const { series, sparkline, zoom, zoomSlider, legendPosition } = params

  const maxLen = series.reduce((m, s) => Math.max(m, s.data.length), 0)
  if (!series.length || maxLen === 0) {
    return buildEmptyOption(params.emptyMessage, theme)
  }

  const ctx = createLineContext(params, theme, maxLen)
  const { legendShown } = ctx

  const visualMap = buildThresholdVisualMap(ctx)
  const dataZoom = buildLineDataZoom(ctx)
  const toolbox = buildLineToolbox(ctx)
  const { xAxis, yAxis, reserveFor } = buildLineAxes(
    ctx,
    zoom && !sparkline && zoomSlider
  )
  const showHSlider = Boolean(dataZoom && zoomSlider)
  const legendOn = (side: typeof legendPosition) =>
    legendShown && legendPosition === side

  const grid = sparkline
    ? { left: 2, right: 2, top: 2, bottom: 2, containLabel: false }
    : {
        left: Math.max(8, (legendOn('left') ? 96 : 0) + reserveFor('left')),
        right: Math.max(12, (legendOn('right') ? 96 : 0) + reserveFor('right')),
        top: Math.max(
          legendOn('top') ? 32 : 0,
          reserveFor('top'),
          toolbox ? 80 : 0,
          12
        ),
        bottom: Math.max(
          (legendOn('bottom') ? 32 : 0) + reserveFor('bottom'),
          showHSlider ? 36 : 0,
          params.axisLabelRotate ? 24 : 0,
          8
        ),
        containLabel: true,
      }

  const anyGradient = series.some(s => (s.area ?? params.area) === 'gradient')

  return {
    animation: params.animate && !prefersReducedMotion(),
    animationDuration: 600,
    animationEasing: 'cubicOut' as const,
    stateAnimation: {
      duration: anyGradient ? 0 : 300,
      easing: 'cubicOut' as const,
    },
    ...(visualMap ? { visualMap } : {}),
    ...(dataZoom ? { dataZoom } : {}),
    ...(toolbox ? { toolbox } : {}),
    legend: buildLegendOption({
      shown: legendShown,
      data: series.map(s => s.name),
      position: legendPosition,
      icon: params.legendIcon,
      align: params.legendAlign,
      colors: { label: theme.text, subtle: theme.subtle, line: theme.border },
      style: params.legendStyle,
    }),
    grid,
    tooltip: buildLineTooltip(ctx),
    xAxis,
    yAxis,
    series: buildLineSeries(ctx),
  }
}
