import {
  resolveAxisName,
  axisNameProps,
  placeValueAxisNames,
  createMultiAxisReserve,
  buildAxisPointerLabel,
} from '@charts/utils'
import type { ComboContext } from './context'

export function buildComboAxes(ctx: ComboContext) {
  const { params, theme, axes, offsets, colorForAxisIndex } = ctx
  const { categories, xAxis, axisLabelRotate, xAxisLabel, gridLines } = params
  const manyAxes = axes.length > 1

  const catName = xAxis?.name
  const catPlacement = catName
    ? resolveAxisName(xAxis?.position ?? 'right', {
        orientation: 'horizontal',
        rotation: xAxis?.orientation,
        nameWidth: Math.ceil(catName.length * 6.5),
        labelExtent: 22 + (axisLabelRotate ? 12 : 0),
      })
    : undefined

  const placements = placeValueAxisNames(axes, offsets)

  const yAxis = axes.map((a, i) => {
    const p = placements[i]
    const accent = a.color ?? colorForAxisIndex(i) ?? theme.subtle
    return {
      type: 'value' as const,
      name: a.name,
      ...axisNameProps(p),
      min: a.min,
      max: a.max,
      inverse: a.inverse,
      position: a.side,
      ...(manyAxes
        ? { offset: offsets.get(a.key) ?? 0, alignTicks: true }
        : {}),
      nameTextStyle: {
        color: manyAxes ? accent : theme.subtle,
        fontSize: 11,
        ...(p?.nameTextStyle ?? {}),
      },
      splitLine: {
        show: i === 0 && gridLines,
        lineStyle: { color: theme.border, type: 'dashed' as const },
      },
      axisLine: manyAxes
        ? { show: true, lineStyle: { color: accent } }
        : { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: manyAxes ? accent : theme.text,
        fontSize: 12,
        formatter: (value: number) => a.format(value),
      },
      axisPointer: {
        label: {
          formatter: (pt: { value: number }) => a.format(Math.round(pt.value)),
          ...buildAxisPointerLabel(theme),
        },
      },
    }
  })

  const xAxisOption = {
    type: 'category' as const,
    data: categories,
    name: catName,
    ...axisNameProps(catPlacement),
    nameTextStyle: {
      color: theme.subtle,
      fontSize: 11,
      ...(catPlacement?.nameTextStyle ?? {}),
    },
    axisLine: { show: true, lineStyle: { color: theme.border } },
    axisTick: { show: false },
    axisLabel: {
      color: theme.text,
      fontSize: 12,
      rotate: axisLabelRotate,
      ...xAxisLabel,
    },
    axisPointer: { type: 'shadow' as const },
  }

  const reserveFor = createMultiAxisReserve({
    axes,
    offsets,
    placements,
    categoryPlacement: catPlacement,
    sideGutter: 56,
  })

  return { xAxis: xAxisOption, yAxis, reserveFor }
}
