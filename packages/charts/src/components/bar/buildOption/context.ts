import { resolveCategoricalPalette } from '@charts/utils'
import type { ThemeColors } from '@charts/utils'
import type { BuildBarOptionParams } from './params'

export function createBarContext(
  params: BuildBarOptionParams,
  theme: ThemeColors
) {
  const {
    isHorizontal,
    xAxis,
    yAxis,
    formatValue,
    stacked,
    stackMode,
    barRadius,
    showValues,
    trackColor,
    series,
    categories,
  } = params

  const valueCfg = isHorizontal ? xAxis : yAxis
  const catCfg = isHorizontal ? yAxis : xAxis
  const valueFormat = valueCfg?.format ?? formatValue

  const percent = stackMode === 'percent'
  const labelBase = {
    show: showValues,
    formatter: (p: { value: number }) => valueFormat(p.value),
    textBorderWidth: 0,
    fontSize: 12,
  }

  return {
    params,
    theme,
    valueCfg,
    catCfg,
    valueAxisName: valueCfg?.name,
    categoryAxisName: catCfg?.name,
    valueFormat,
    grouped: Boolean(series?.length && categories?.length),
    percent,
    stacking: stacked || percent,
    categorical: resolveCategoricalPalette(),
    borderRadius: isHorizontal
      ? [0, barRadius, barRadius, 0]
      : [barRadius, barRadius, 0, 0],
    trackFill: trackColor ?? theme.neutral,
    labelOutside: {
      ...labelBase,
      position: (isHorizontal ? 'right' : 'top') as 'right' | 'top',
      color: theme.text,
    },
    labelInside: {
      ...labelBase,
      position: 'inside' as const,
      color: theme.inverse,
    },
  }
}

export type BarContext = ReturnType<typeof createBarContext>
