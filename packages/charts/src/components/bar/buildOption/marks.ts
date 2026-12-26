import { resolveVariant } from '@charts/utils'
import type { BarContext } from './context'

export function createBarMarks(ctx: BarContext) {
  const { params, theme, valueFormat } = ctx
  const { referenceLine, isHorizontal, palette, markPoints } = params

  const isAverage = referenceLine === 'average'
  const fixedRef =
    referenceLine && referenceLine !== 'average' ? referenceLine : undefined

  const fixedMarkLine = fixedRef
    ? {
        silent: true,
        symbol: 'none' as const,
        lineStyle: { color: theme.subtle, type: 'dashed' as const, width: 1 },
        label: {
          show: true,
          position: 'end' as const,
          distance: 8,
          rotate: 0,
          color: theme.subtle,
          fontSize: 11,
          backgroundColor: theme.surface,
          borderColor: theme.border,
          borderWidth: 1,
          borderRadius: 4,
          padding: [2, 6] as [number, number],
          formatter: () => fixedRef.label ?? valueFormat(fixedRef.value),
        },
        data: [
          isHorizontal ? { xAxis: fixedRef.value } : { yAxis: fixedRef.value },
        ],
      }
    : undefined

  const averageMarkLine = (color: string) => ({
    silent: true,
    symbol: 'none' as const,
    lineStyle: { color, type: 'dashed' as const, width: 1.5 },
    label: {
      position: 'end' as const,
      color,
      fontSize: 11,
      formatter: (p: { value: number }) => valueFormat(Math.round(p.value)),
    },
    data: [{ type: 'average' as const, name: 'Avg' }],
  })

  const markPointData = markPoints.map(type => ({ type }))
  const markPoint = (color: string) =>
    markPoints.length
      ? {
          symbol: 'pin' as const,
          symbolSize: 42,
          data: markPointData,
          itemStyle: { color },
          emphasis: { disabled: true },
          label: {
            color: theme.inverse,
            fontSize: 11,
            formatter: (p: { value: number }) => valueFormat(p.value),
          },
        }
      : undefined

  const markLineFor = (color: string, isFirst: boolean) =>
    isAverage ? averageMarkLine(color) : isFirst ? fixedMarkLine : undefined

  const singleMarkLine = () =>
    isAverage
      ? averageMarkLine(
          palette === 'categorical' ? theme.subtle : resolveVariant('primary')
        )
      : fixedMarkLine

  return { markPoint, markLineFor, singleMarkLine }
}
