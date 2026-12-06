import type { BarDatum, BarSeries, BarSort } from '../types'

export function orderBarData(data: BarDatum[], sort: BarSort): BarDatum[] {
  if (sort === 'none') return data
  return [...data].sort((a, b) =>
    sort === 'asc' ? a.value - b.value : b.value - a.value
  )
}

export function getBarCategories(p: {
  data: BarDatum[]
  categories?: string[]
  series?: BarSeries[]
  sort: BarSort
  isHorizontal: boolean
}): string[] {
  const grouped = Boolean(p.series?.length && p.categories?.length)
  const cats = grouped
    ? (p.categories as string[])
    : orderBarData(p.data, p.sort).map(d => d.label)
  return p.isHorizontal ? [...cats].reverse() : cats
}
