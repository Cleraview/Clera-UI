import { valueOf } from '@charts/utils'
import type { EChartEventParams } from '@charts/hooks'
import type { LinePointClick } from './types'

export function resolvePoint(params: EChartEventParams): LinePointClick {
  const raw = params.value
  const value = valueOf(raw)
  const x = Array.isArray(raw)
    ? (raw[0] as string | number)
    : (params.name ?? '')
  return {
    seriesName: params.seriesName ?? '',
    x,
    value: Number.isFinite(value) ? value : 0,
    index: params.dataIndex ?? -1,
  }
}
