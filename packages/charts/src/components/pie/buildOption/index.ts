import {
  prefersReducedMotion,
  buildLegendOption,
  readThemeColors,
  buildEmptyOption,
  buildTooltipChrome,
} from '@charts/utils'
import type { ThemeColors } from '@charts/utils'
import { createPieContext, resolvePieSeries } from './context'
import { buildCalendarComponent, buildDayNumberSeries } from './calendar'
import { buildPieSeries } from './series'
import type { PieGeo, PieSeries } from '../types'
import type { BuildPieOptionParams, SliceParams } from './params'

export type { BuildPieOptionParams } from './params'

function buildGeoComponent(geo: PieGeo, theme: ThemeColors) {
  return {
    map: geo.map,
    roam: geo.roam ?? false,
    silent: !geo.roam,
    layoutCenter: geo.layoutCenter ?? ['50%', '50%'],
    layoutSize: geo.layoutSize ?? '92%',
    ...(geo.aspectScale !== undefined ? { aspectScale: geo.aspectScale } : {}),
    itemStyle: {
      areaColor: geo.areaColor ?? theme.sunken,
      borderColor: geo.borderColor ?? theme.border,
      borderWidth: 1,
    },
    emphasis: { disabled: true },
  }
}

function uniqueLabels(seriesInput: PieSeries[]): string[] {
  const seen = new Set<string>()
  seriesInput.forEach(s => s.data.forEach(d => seen.add(d.label)))
  return [...seen]
}

export function buildPieOption(params: BuildPieOptionParams) {
  const theme = readThemeColors()
  if (!resolvePieSeries(params).some(s => s.data.length > 0)) {
    return buildEmptyOption(params.emptyMessage, theme)
  }

  const ctx = createPieContext(params, theme)
  const { geo, calendar, formatValue } = params

  return {
    animation: params.animate && !prefersReducedMotion(),
    animationDuration: 600,
    animationEasing: 'cubicOut' as const,
    ...(geo ? { geo: buildGeoComponent(geo, theme) } : {}),
    ...(calendar
      ? {
          calendar: buildCalendarComponent(calendar, ctx.calendarLayout, theme),
        }
      : {}),
    legend: buildLegendOption({
      shown: ctx.legendShown,
      data: uniqueLabels(ctx.seriesInput),
      position: params.legendPosition,
      icon: params.legendIcon,
      align: params.legendAlign,
      scrollable: params.scrollableLegend,
      sideWidth:
        ctx.legendVertical && ctx.width > 0 ? ctx.sideLegendWidth : undefined,
      colors: { label: theme.text, subtle: theme.subtle, line: theme.border },
      style: params.legendStyle,
    }),
    tooltip: {
      show: params.showTooltip,
      trigger: 'item' as const,
      ...buildTooltipChrome(theme),
      formatter: (p: SliceParams) => {
        const head =
          ctx.multi && p.seriesName ? `${p.seriesName} · ${p.name}` : p.name
        return `${head}: ${formatValue(p.value)} (${p.percent}%)`
      },
    },
    series: [
      ...buildDayNumberSeries(calendar, ctx.calendarLayout, theme),
      ...buildPieSeries(ctx),
    ],
  }
}
