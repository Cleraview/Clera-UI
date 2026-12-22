import {
  resolveCategoricalPalette,
  paletteColorAt,
  resolveSeriesColor,
  normalizeValueAxes,
  computeAxisOffsets,
  createSeriesAxisResolver,
} from '@charts/utils'
import type { ThemeColors } from '@charts/utils'
import type { BuildLineOptionParams } from './params'

export function createLineContext(
  params: BuildLineOptionParams,
  theme: ThemeColors,
  maxLen: number
) {
  const { categories, series, xAxisType, palette, formatValue, formatX } =
    params

  const cats =
    xAxisType === 'category'
      ? categories?.length
        ? categories
        : Array.from({ length: maxLen }, (_, i) => i)
      : undefined

  const categorical = resolveCategoricalPalette()
  const seriesColors = series.map((s, i) =>
    resolveSeriesColor(s, paletteColorAt(palette, categorical, i))
  )

  const axes = normalizeValueAxes(params.yAxes, {
    format: formatValue,
    min: params.min,
    max: params.max,
  })
  const offsets = computeAxisOffsets(axes)
  const seriesAxisIndex = createSeriesAxisResolver(axes)

  const fmtX = formatX ?? ((v: string | number) => String(v))
  const fmtFor = (name?: string) => {
    const s = series.find(x => x.name === name)
    return axes[seriesAxisIndex(s?.yAxis)]?.format ?? formatValue
  }

  const multi = series.length > 1
  const legendShown = !params.sparkline && (params.showLegend ?? multi)

  return {
    params,
    theme,
    maxLen,
    cats,
    seriesColors,
    axes,
    offsets,
    seriesAxisIndex,
    fmtX,
    fmtFor,
    multi,
    legendShown,
  }
}

export type LineContext = ReturnType<typeof createLineContext>
