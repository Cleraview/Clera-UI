import {
  prefersReducedMotion,
  buildLegendOption,
  readThemeColors,
  buildEmptyOption,
} from '@/utils'
import { createBarContext } from './context'
import { buildBarSeries } from './series'
import { buildBarAxes } from './axes'
import { buildBarZoom, buildBarBrush, buildBarTooltip } from './interaction'
import type { BuildBarOptionParams } from './params'
import type { BarSeries } from '../types'

export type { BuildBarOptionParams } from './params'
export { orderBarData, getBarCategories } from './order'

export function buildBarOption(params: BuildBarOptionParams) {
  const theme = readThemeColors()
  const ctx = createBarContext(params, theme)
  const { grouped } = ctx

  if (!grouped && !params.data.length) {
    return buildEmptyOption(params.emptyMessage, theme)
  }

  const {
    isHorizontal,
    legendPosition,
    showValues,
    referenceLine,
    selectable,
    markPoints,
    axisBreaks,
    axisBreakExpandable,
    axisLabelRotate,
  } = params

  const legendShown = grouped && (params.showLegend ?? true)
  const legendOn = (side: typeof legendPosition) =>
    legendShown && legendPosition === side

  const { cats, seriesList } = buildBarSeries(ctx)
  const { dataZoom, showVSlider, showHSlider } = buildBarZoom(
    ctx,
    cats.length,
    legendShown
  )
  const { xAxis, yAxis, valueNameWidth, reserveFor } = buildBarAxes(
    ctx,
    cats,
    showHSlider
  )
  const brush = buildBarBrush(ctx)
  const expandableBreaks = axisBreaks.length > 0 && axisBreakExpandable

  return {
    animation: params.animate && !prefersReducedMotion(),
    animationDuration: 600,
    animationEasing: 'cubicOut' as const,
    ...(brush ?? {}),
    ...(dataZoom ? { dataZoom } : {}),
    legend: buildLegendOption({
      shown: legendShown,
      data: grouped
        ? (params.series as BarSeries[])
            .filter(s => !s.silent)
            .map(s =>
              s.legendIcon !== undefined
                ? { name: s.name, icon: s.legendIcon }
                : s.name
            )
        : undefined,
      position: legendPosition,
      icon: params.legendIcon,
      align: params.legendAlign,
      topOffset: expandableBreaks ? 12 : 0,
      colors: { label: theme.text, subtle: theme.subtle, line: theme.border },
      style: params.legendStyle,
    }),
    grid: {
      left: Math.max(
        legendOn('left') ? 96 : 8,
        valueNameWidth,
        reserveFor('left')
      ),
      right: Math.max(
        legendOn('right') ? 96 : 0,
        referenceLine && !isHorizontal ? 72 : 0,
        isHorizontal && showValues ? 56 : 0,
        showVSlider ? 40 : 0,
        reserveFor('right'),
        8
      ),
      top: Math.max(
        legendOn('top') ? 36 : 0,
        referenceLine && isHorizontal ? 30 : 0,
        selectable ? 26 : 0,
        markPoints.length && !isHorizontal ? 32 : 0,
        expandableBreaks ? 44 : 0,
        !isHorizontal && ctx.valueAxisName ? 24 : 0,
        reserveFor('top'),
        showValues && !isHorizontal ? 28 : 12
      ),
      bottom: Math.max(
        legendOn('bottom') ? 36 : 0,
        (showHSlider ? 26 : 0) + (axisLabelRotate ? 34 : showHSlider ? 16 : 8),
        reserveFor('bottom'),
        8
      ),
      containLabel: true,
    },
    tooltip: buildBarTooltip(ctx),
    xAxis,
    yAxis,
    series: seriesList,
  }
}
