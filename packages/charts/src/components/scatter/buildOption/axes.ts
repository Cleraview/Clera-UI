import { resolveAxisName, axisNameProps } from '@charts/utils'
import type { GridSide } from '@charts/utils'
import type { ScatterXAxis, ScatterYAxis } from '../types'
import type { ScatterContext } from './context'

export function buildScatterAxes(ctx: ScatterContext) {
  const { params, theme, axisLabelStyle, splitLine } = ctx
  const { xAxis, yAxis, formatValue } = params

  const xPlacement = resolveAxisName(xAxis?.position ?? 'middle', {
    orientation: xAxis?.orientation ?? 'horizontal',
    labelExtent: 22,
  })
  const yPlacement = resolveAxisName(yAxis?.position ?? 'middle', {
    orientation: yAxis?.orientation ?? 'vertical',
    side: yAxis?.side ?? 'left',
    labelExtent: 32,
  })

  const reserve = (side: GridSide) =>
    (xAxis?.name && xPlacement.reserveSide === side ? xPlacement.reserve : 0) +
    (yAxis?.name && yPlacement.reserveSide === side ? yPlacement.reserve : 0)

  const makeAxis =
    (
      axis: ScatterXAxis | ScatterYAxis | undefined,
      placement: typeof xPlacement
    ) =>
    (gridIndex?: number) => ({
      type: 'value' as const,
      ...(gridIndex !== undefined ? { gridIndex } : {}),
      min: axis?.min,
      max: axis?.max,
      scale: true,
      name: axis?.name,
      ...axisNameProps(placement),
      nameTextStyle: { color: theme.text, ...placement.nameTextStyle },
      axisLabel: { ...axisLabelStyle, formatter: axis?.format ?? formatValue },
      axisLine: { lineStyle: { color: theme.border } },
      splitLine,
    })

  return {
    makeXAxis: makeAxis(xAxis, xPlacement),
    makeYAxis: makeAxis(yAxis, yPlacement),
    reserve,
  }
}

export function buildAggregateBarView(ctx: ScatterContext) {
  const { params, theme, colorFor, axisLabelStyle, splitLine } = ctx
  const { series, aggregate, formatValue } = params
  const dim = aggregate?.dimension ?? 0
  const barFormat = aggregate?.formatValue ?? formatValue
  const categories = series.map(s => s.name)

  const barSeries = series.map((s, i) => {
    const avg = s.data.length
      ? s.data.reduce((sum, p) => sum + p[dim], 0) / s.data.length
      : 0
    return {
      type: 'bar' as const,
      id: s.name,
      name: s.name,
      barGap: '-100%',
      barCategoryGap: '40%',
      barMaxWidth: 80,
      itemStyle: { color: colorFor(s, i), borderRadius: [4, 4, 0, 0] },
      label: {
        show: true,
        position: 'top' as const,
        color: theme.text,
        formatter: (p: { value: number | string }) =>
          typeof p.value === 'number' ? barFormat(p.value) : '',
      },
      data: categories.map(c =>
        c === s.name ? { value: avg, groupId: s.name } : '-'
      ),
      universalTransition: { enabled: true },
    }
  })

  return {
    xAxis: {
      type: 'category' as const,
      data: categories,
      axisLabel: axisLabelStyle,
      axisLine: { lineStyle: { color: theme.border } },
    },
    yAxis: {
      type: 'value' as const,
      scale: true,
      axisLabel: { ...axisLabelStyle, formatter: barFormat },
      axisLine: { lineStyle: { color: theme.border } },
      splitLine,
    },
    series: barSeries,
  }
}
