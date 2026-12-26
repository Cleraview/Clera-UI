import type { LandingLayout } from '@/blocks/landing/LandingSection'

const COLUMNS = {
  grid: 'sm:grid-cols-2 lg:grid-cols-3',
  one: '',
  two: 'sm:grid-cols-2',
}

export const columnsOf = (layout: LandingLayout, count: number) => {
  if (layout === 'grid') return COLUMNS.grid
  if (count === 1) return COLUMNS.one
  return count === 2 ? COLUMNS.two : COLUMNS.grid
}
