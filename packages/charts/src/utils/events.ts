import type { EChartEventParams } from '@charts/hooks'

export interface LabeledDatum {
  label: string
  value: number
}

export function resolveLabeledDatum<T extends LabeledDatum>(
  params: EChartEventParams,
  data: T[]
): [T, number] {
  const name = params.name ?? ''
  const index = data.findIndex(d => d.label === name)
  if (index >= 0) return [data[index], index]
  const value = typeof params.value === 'number' ? params.value : 0
  return [{ label: name, value } as T, params.dataIndex ?? -1]
}
