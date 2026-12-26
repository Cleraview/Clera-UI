import {
  lighten,
  resolveVariant,
  resolveCategoricalPalette,
} from '@charts/utils'
import type { ThemeColors } from '@charts/utils'
import { computeCalendarLayout } from './calendar'
import type { PieCoord, PieSeries } from '../types'
import type { BuildPieOptionParams } from './params'

export function resolvePieSeries(params: BuildPieOptionParams): PieSeries[] {
  return params.series?.length ? params.series : [{ data: params.data }]
}

export function createPieContext(
  params: BuildPieOptionParams,
  theme: ThemeColors
) {
  const { calendar, geo, legendPosition, showLegend } = params
  const width = params.width ?? 0
  const height = params.height ?? 0
  const seriesInput = resolvePieSeries(params)

  const legendShown = showLegend ?? seriesInput.length === 1
  const legendVertical = legendPosition === 'left' || legendPosition === 'right'
  const legendLabelChars = seriesInput.reduce(
    (n, s) => s.data.reduce((m, d) => Math.max(m, d.label.length), n),
    0
  )
  const legendSideWidth = 20 + legendLabelChars * 7
  const sideLegendWidth =
    legendVertical && width > 0
      ? Math.min(legendSideWidth, Math.max(64, Math.round(width * 0.42)))
      : legendSideWidth
  const legendSideKnown =
    legendShown && legendVertical && seriesInput.length === 1 && width > 0

  const calendarLayout = computeCalendarLayout(params, {
    legendShown,
    legendSideWidth,
  })

  const pieAreaW = Math.max(0, width - sideLegendWidth)

  const defaultOuterRadius = (): PieCoord => {
    if (calendar) return Math.round(calendarLayout.cell * 0.38)
    if (geo) return 24
    if (legendSideKnown) {
      return Math.round(Math.min(pieAreaW, height || pieAreaW) * 0.375)
    }
    return '75%'
  }

  const defaultCenter = (): [PieCoord, PieCoord] => {
    if (!legendShown || seriesInput.length > 1) return ['50%', '50%']
    if (legendPosition === 'top') return ['50%', '56%']
    if (legendPosition === 'bottom') return ['50%', '46%']
    if (legendSideKnown) {
      const centerX =
        legendPosition === 'left'
          ? sideLegendWidth + pieAreaW / 2
          : pieAreaW / 2
      return [Math.round(centerX), '50%']
    }
    if (legendPosition === 'left') return ['56%', '50%']
    return ['44%', '50%']
  }

  const brandRamp = (count: number) => {
    const base = resolveVariant('primary')
    return Array.from({ length: Math.max(count, 1) }, (_, i) =>
      lighten(base, Math.min(0.62, i * 0.12))
    )
  }

  return {
    params,
    theme,
    seriesInput,
    multi: Boolean(params.series?.length),
    stacked: params.stacked ?? false,
    compact: params.compact ?? false,
    width,
    legendShown,
    legendVertical,
    sideLegendWidth,
    calendarLayout,
    categorical: resolveCategoricalPalette(),
    brandRamp,
    defaultCenter,
    resolveRadius: (
      inner?: PieCoord,
      outer?: PieCoord
    ): [PieCoord, PieCoord] => [inner ?? 0, outer ?? defaultOuterRadius()],
  }
}

export type PieContext = ReturnType<typeof createPieContext>
