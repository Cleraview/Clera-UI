import type { ReactNode } from 'react'

export const isFilled = (node: ReactNode) =>
  node !== null && node !== undefined && node !== false && node !== ''
