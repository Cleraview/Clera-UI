import type { HTMLAttributes } from 'react'

export type AffixSide = 'top' | 'bottom'

export interface AffixProps extends HTMLAttributes<HTMLDivElement> {
  side?: AffixSide
  offset?: number
  disabled?: boolean
  onStuckChange?: (isStuck: boolean) => void
}
