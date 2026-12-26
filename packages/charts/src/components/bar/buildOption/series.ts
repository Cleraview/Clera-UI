import {
  lighten,
  resolveVariant,
  buildItemHighlight,
  paletteColorAt,
  resolveSeriesColor,
} from '@charts/utils'
import { orderBarData } from './order'
import { createBarMarks } from './marks'
import type { BarContext } from './context'
import type { BarSeries } from '../types'

const FLAT_RADIUS = [0, 0, 0, 0]

function buildGroupedSeries(ctx: BarContext, cats: string[]) {
  const { params, categorical, percent, stacking, borderRadius, trackFill } =
    ctx
  const { isHorizontal, barWidth, showTrack, barRadius, highlightOnHover } =
    params
  const { markPoint, markLineFor } = createBarMarks(ctx)
  const list = params.series as BarSeries[]

  const defaultStack = stacking ? 'total' : undefined
  const stackOf = (s: BarSeries) => s.stack ?? defaultStack
  const anyStacked = list.some(s => Boolean(stackOf(s)))
  const groupWidth = barWidth ?? (anyStacked ? (isHorizontal ? 12 : 40) : 28)
  const lastInStack = new Map<string, number>()
  list.forEach((s, i) => {
    const sk = stackOf(s)
    if (sk) lastInStack.set(sk, i)
  })
  const totals = percent
    ? cats.map((_, ci) => list.reduce((sum, s) => sum + (s.data[ci] ?? 0), 0))
    : []

  return list.map((s, i) => {
    const color = resolveSeriesColor(s, categorical[i % categorical.length])
    const seriesStack = stackOf(s)
    const isInnerStacked = Boolean(
      seriesStack && lastInStack.get(seriesStack) !== i
    )
    const withTrack = showTrack && i === 0
    const values = percent
      ? s.data.map((v, ci) => (totals[ci] > 0 ? (v / totals[ci]) * 100 : 0))
      : s.data
    return {
      name: s.name,
      type: 'bar',
      stack: seriesStack,
      silent: s.silent ?? false,
      data: isHorizontal ? [...values].reverse() : values,
      itemStyle: {
        color,
        borderRadius: isInnerStacked ? FLAT_RADIUS : borderRadius,
      },
      ...buildItemHighlight(color, highlightOnHover),
      barMaxWidth: groupWidth,
      label: s.silent
        ? { show: false }
        : seriesStack
          ? ctx.labelInside
          : ctx.labelOutside,
      markLine: s.silent ? undefined : markLineFor(color, i === 0),
      markPoint: s.silent ? undefined : markPoint(color),
      showBackground: withTrack,
      backgroundStyle: withTrack
        ? { color: trackFill, borderRadius: barRadius }
        : undefined,
    }
  })
}

function buildSingleSeries(
  ctx: BarContext,
  ordered: ReturnType<typeof orderBarData>
) {
  const { params, categorical, borderRadius, trackFill } = ctx
  const { isHorizontal, barRadius, barWidth, palette, showTrack } = params
  const { markPoint, singleMarkLine } = createBarMarks(ctx)
  const negativeRadius = isHorizontal
    ? [barRadius, 0, 0, barRadius]
    : [0, 0, barRadius, barRadius]

  const seriesData = ordered.map((datum, index) => {
    const color = resolveSeriesColor(
      datum,
      paletteColorAt(palette, categorical, index)
    )
    return {
      value: datum.value,
      itemStyle: {
        color,
        borderRadius: datum.value < 0 ? negativeRadius : borderRadius,
      },
      emphasis: { itemStyle: { color: lighten(color) } },
    }
  })

  return [
    {
      type: 'bar',
      data: isHorizontal ? [...seriesData].reverse() : seriesData,
      barMaxWidth: barWidth ?? (isHorizontal ? 12 : 40),
      label: ctx.labelOutside,
      markLine: singleMarkLine(),
      markPoint: markPoint(resolveVariant('primary')),
      showBackground: showTrack,
      backgroundStyle: showTrack
        ? { color: trackFill, borderRadius: barRadius }
        : undefined,
    },
  ]
}

export function buildBarSeries(ctx: BarContext) {
  if (ctx.grouped) {
    const cats = ctx.params.categories as string[]
    return { cats, seriesList: buildGroupedSeries(ctx, cats) }
  }
  const ordered = orderBarData(ctx.params.data, ctx.params.sort)
  return {
    cats: ordered.map(d => d.label),
    seriesList: buildSingleSeries(ctx, ordered),
  }
}
