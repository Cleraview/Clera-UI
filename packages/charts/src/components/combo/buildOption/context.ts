import {
  normalizeValueAxes,
  computeAxisOffsets,
  createSeriesAxisResolver,
} from '@charts/utils'
import type { ThemeColors } from '@charts/utils'
import { resolveSeriesColors } from './summaryPie'
import type { ComboSeries } from '../types'
import type { BuildComboOptionParams } from './params'

const identity = (value: number) => String(value)

export function createComboContext(
  params: BuildComboOptionParams,
  theme: ThemeColors
) {
  const { series } = params
  const seriesColors = resolveSeriesColors(series)
  const axes = normalizeValueAxes(params.yAxes, { format: identity })
  const offsets = computeAxisOffsets(axes)
  const seriesAxisIndex = createSeriesAxisResolver(axes)

  const formatForSeries = (s?: ComboSeries) =>
    axes[seriesAxisIndex(s?.yAxis)]?.format ?? identity

  const colorForAxisIndex = (idx: number) => {
    const si = series.findIndex(s => seriesAxisIndex(s.yAxis) === idx)
    return si >= 0 ? seriesColors[si] : undefined
  }

  return {
    params,
    theme,
    seriesColors,
    axes,
    offsets,
    seriesAxisIndex,
    formatForSeries,
    colorForAxisIndex,
  }
}

export type ComboContext = ReturnType<typeof createComboContext>
