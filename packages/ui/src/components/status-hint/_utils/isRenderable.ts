import type { ReactNode } from 'react'

export const isRenderable = (node: ReactNode) =>
  node !== undefined &&
  node !== null &&
  typeof node !== 'boolean' &&
  node !== ''
