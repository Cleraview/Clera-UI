import type { ScrollSpyOffset } from '../types'

export const resolveOffset = (offset: ScrollSpyOffset, height: number) =>
  typeof offset === 'number' ? offset : (parseFloat(offset) / 100) * height
