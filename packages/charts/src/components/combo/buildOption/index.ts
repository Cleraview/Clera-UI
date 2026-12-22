import {
  prefersReducedMotion,
  buildLegendOption,
  readThemeColors,
  buildEmptyOption,
  buildTooltipChrome,
  buildAxisPointerLabel,
  buildCrossAxisPointer,
  formatAxisTooltip,
} from '@charts/utils'
import { createComboContext } from './context'
import type { ComboContext } from './context'
import { buildComboSeries } from './series'
import { buildComboAxes } from './axes'
import { buildSummaryPieSeries } from './summaryPie'
import type { BuildComboOptionParams } from './params'

export type { BuildComboOptionParams } from './params'
export {
  SUMMARY_PIE_ID,
  resolveSeriesColors,
  buildSummaryPieSeries,
  summaryPieData,
} from './summaryPie'

const LEGEND_RESERVE = 52
const LEGEND_ICON_WIDTH = 20
const LEGEND_CHAR_WIDTH = 6.8
const LEGEND_GAP = 24

type AxisTooltipParam = {
  axisValueLabel?: string
  name?: string
  seriesName?: string
  value: number
  marker?: string
}

function buildComboTooltip(ctx: ComboContext) {
  const { params, theme, formatForSeries } = ctx
  return {
    show: params.showTooltip,
    trigger: 'axis',
    axisPointer: {
      ...buildCrossAxisPointer(theme),
      triggerEmphasis: false,
      label: { ...buildAxisPointerLabel(theme) },
    },
    ...buildTooltipChrome(theme, 'axis'),
    formatter: (args: AxisTooltipParam[]) => {
      const arr = Array.isArray(args) ? args : [args]
      const head = arr[0]?.axisValueLabel ?? arr[0]?.name ?? ''
      return formatAxisTooltip(head, arr, p =>
        formatForSeries(params.series.find(item => item.name === p.seriesName))(
          p.value
        )
      )
    },
  }
}

export function buildComboOption(params: BuildComboOptionParams) {
  const theme = readThemeColors()
  const { series, categories, showLegend, legendPosition, summaryPie } = params

  if (!series.length || !categories.length) {
    return buildEmptyOption(params.emptyMessage, theme)
  }

  const ctx = createComboContext(params, theme)
  const { xAxis, yAxis, reserveFor } = buildComboAxes(ctx)
  const legendOn = (side: typeof legendPosition) =>
    showLegend && legendPosition === side

  const longestLegendLabel = series.reduce(
    (n, s) => Math.max(n, (s.name ?? '').length),
    0
  )
  const legendSideReserve = Math.round(
    LEGEND_ICON_WIDTH + longestLegendLabel * LEGEND_CHAR_WIDTH + LEGEND_GAP
  )

  const legendTopPct = legendOn('top') ? 6 : 0
  const pieShare = summaryPie ? (summaryPie.share ?? 0.5) : 0
  const pieBandPct = pieShare * 100

  const pieSeries = summaryPie
    ? [
        buildSummaryPieSeries(
          series,
          ctx.seriesColors,
          params.activeIndex ?? 0,
          {
            center: ['50%', `${pieBandPct / 2 + legendTopPct}%`],
            innerRadius: summaryPie.innerRadius,
            outerRadius:
              summaryPie.outerRadius ?? `${Math.round(pieShare * 56)}%`,
            showLabels: summaryPie.showLabels ?? true,
            format: ctx.formatForSeries(series[0]),
            animate: params.animate,
          }
        ),
      ]
    : []

  return {
    animation: params.animate && !prefersReducedMotion(),
    animationDuration: 600,
    animationEasing: 'cubicOut' as const,
    legend: buildLegendOption({
      shown: showLegend,
      data: series.map(s => s.name),
      position: legendPosition,
      icon: params.legendIcon,
      align: params.legendAlign,
      colors: { label: theme.text, subtle: theme.subtle, line: theme.border },
      style: params.legendStyle,
    }),
    grid: {
      left: Math.max(
        8,
        (legendOn('left') ? legendSideReserve : 0) + reserveFor('left')
      ),
      right: Math.max(
        8,
        (legendOn('right') ? legendSideReserve : 0) + reserveFor('right')
      ),
      top: summaryPie
        ? `${pieBandPct + legendTopPct}%`
        : Math.max(
            (legendOn('top') ? LEGEND_RESERVE : 0) + reserveFor('top'),
            12
          ),
      bottom: Math.max(
        (legendOn('bottom') ? LEGEND_RESERVE : 0) + reserveFor('bottom'),
        params.axisLabelRotate ? 24 : 0,
        8
      ),
      containLabel: true,
    },
    tooltip: buildComboTooltip(ctx),
    xAxis,
    yAxis,
    series: [...buildComboSeries(ctx), ...pieSeries],
  }
}
