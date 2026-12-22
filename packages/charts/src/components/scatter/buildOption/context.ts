import {
  resolveCategoricalPalette,
  paletteColorAt,
  resolveSeriesColor,
} from '@charts/utils'
import type { ThemeColors } from '@charts/utils'
import { panelCountOf, computePanelLayout } from './layout'
import type { ScatterSeries } from '../types'
import type { BuildScatterOptionParams } from './params'

export function createScatterContext(
  params: BuildScatterOptionParams,
  theme: ThemeColors
) {
  const { series, columns, width, title, showLegend, palette, gridLines } =
    params
  const categorical = resolveCategoricalPalette()
  const panelCount = panelCountOf(series)
  const multiGrid = panelCount > 0

  return {
    params,
    theme,
    multiGrid,
    panelGrids: multiGrid
      ? computePanelLayout(panelCount, columns, width, Boolean(title)).grids
      : [],
    legendShown: showLegend ?? (!multiGrid && series.length > 1),
    colorFor: (s: ScatterSeries, i: number) =>
      resolveSeriesColor(s, paletteColorAt(palette, categorical, i)),
    axisIndex: (s: ScatterSeries) =>
      multiGrid
        ? { xAxisIndex: s.gridIndex ?? 0, yAxisIndex: s.gridIndex ?? 0 }
        : {},
    axisLabelStyle: { color: theme.subtle, fontSize: 11 },
    splitLine: {
      show: gridLines,
      lineStyle: { color: theme.border, type: 'dashed' as const },
    },
  }
}

export type ScatterContext = ReturnType<typeof createScatterContext>
