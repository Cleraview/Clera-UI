import type { AccordionSize } from '@/components/accordion/types'

const LEADING_WIDTH: Record<AccordionSize, string> = {
  sm: '1rem',
  md: '1.25rem',
  lg: '1.25rem',
}

const LEADING_GAP: Record<AccordionSize, string> = {
  sm: 'var(--spacing-space-sm)',
  md: 'var(--spacing-space-sm)',
  lg: 'var(--spacing-space-md)',
}

export const contentIndent = (
  size: AccordionSize,
  leadingCount: number
): string | undefined => {
  if (leadingCount === 0) return undefined
  return `calc(${leadingCount} * (${LEADING_WIDTH[size]} + ${LEADING_GAP[size]}))`
}
