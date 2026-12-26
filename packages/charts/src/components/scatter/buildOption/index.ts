import type { EChartsCoreOption } from 'echarts/core'
import {
  readThemeColors,
  prefersReducedMotion,
  buildLegendOption,
  buildEmptyOption,
  buildTooltipChrome,
  buildAxisPointerLabel,
  buildCrossAxisPointer,
} from '@charts/utils'
import { buildTimelineOption } from './timeline'
import { createScatterContext } from './context'
import { buildScatterSeries, buildRegressionSeries } from './series'
import { buildScatterAxes, buildAggregateBarView } from './axes'
import type { BuildScatterOptionParams } from './params'

export type { BuildScatterOptionParams } from './params'
export { panelCountOf, computePanelLayout } from './layout'

export function buildScatterOption(params: BuildScatterOptionParams) {
  const { series, title, subtitle, legendPosition, formatValue, steps } = params

  if (steps && steps.length > 0) return buildTimelineOption(params)

  const theme = readThemeColors()
  if (!series.some(s => s.data.length > 0)) {
    return buildEmptyOption(params.emptyMessage, theme)
  }

  const ctx = createScatterContext(params, theme)
  const { legendShown, multiGrid, panelGrids } = ctx
  const { makeXAxis, makeYAxis, reserve } = buildScatterAxes(ctx)
  const transitionDuration = params.transitionDuration ?? 1000
  const animation = params.animate && !prefersReducedMotion()
  const titleReserve = title ? (subtitle ? 46 : 28) : 0
  const legendGap = (side: typeof legendPosition, shown: number) =>
    legendShown && legendPosition === side ? shown : 12

  const singleGrid = {
    left: legendGap('left', 96) + reserve('left'),
    right: legendGap('right', 96) + reserve('right'),
    top: legendGap('top', 40) + titleReserve + reserve('top'),
    bottom: legendGap('bottom', 40) + reserve('bottom'),
    containLabel: true,
  }

  const titleOption = title
    ? {
        title: {
          text: title,
          ...(subtitle ? { subtext: subtitle } : {}),
          left: 'center' as const,
          top: 0,
          textStyle: { color: theme.text },
          subtextStyle: { color: theme.subtle },
        },
      }
    : {}

  const legend = buildLegendOption({
    shown: legendShown,
    data: series.map(s => s.name),
    position: legendPosition,
    icon: params.legendIcon,
    align: params.legendAlign,
    topOffset: legendPosition === 'top' ? titleReserve : 0,
    colors: { label: theme.text, subtle: theme.subtle, line: theme.border },
    style: params.legendStyle,
  })

  if (params.aggregate && params.view === 'bar') {
    return {
      animation,
      animationDurationUpdate: transitionDuration,
      ...titleOption,
      legend,
      grid: singleGrid,
      ...buildAggregateBarView(ctx),
      tooltip: {
        show: params.showTooltip,
        trigger: 'item' as const,
        ...buildTooltipChrome(theme),
      },
    } as EChartsCoreOption
  }

  return {
    animation,
    animationDuration: 600,
    animationDurationUpdate: transitionDuration,
    animationEasing: 'cubicOut' as const,
    ...titleOption,
    legend,
    grid: multiGrid ? panelGrids : singleGrid,
    xAxis: multiGrid ? panelGrids.map((_, i) => makeXAxis(i)) : makeXAxis(),
    yAxis: multiGrid ? panelGrids.map((_, i) => makeYAxis(i)) : makeYAxis(),
    tooltip: {
      show: params.showTooltip,
      trigger: 'item' as const,
      ...(params.showCrosshair
        ? {
            axisPointer: {
              ...buildCrossAxisPointer(theme),
              label: { ...buildAxisPointerLabel(theme) },
            },
          }
        : {}),
      ...buildTooltipChrome(theme),
      formatter: (p: { seriesName: string; value: [number, number] }) =>
        `${p.seriesName}<br/>(${formatValue(p.value[0])}, ${formatValue(p.value[1])})`,
    },
    series: [...buildScatterSeries(ctx), ...buildRegressionSeries(ctx)],
  }
}
