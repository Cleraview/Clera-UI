import type { BadgeProps } from '@ui/components/badge'
import type { ClassSource } from './classes'

export const SOURCE_LABELS: Record<ClassSource, string> = {
  token: 'Token',
  tailwind: 'Tailwind',
  plugin: 'tw-animate',
  custom: 'Clera',
  variant: 'Variant',
  key: 'Key',
}

export const SOURCE_BADGES: Record<ClassSource, BadgeProps['variant']> = {
  token: 'primary',
  tailwind: 'info',
  plugin: 'warning',
  custom: 'secondary',
  variant: 'light',
  key: 'success',
}

const TEXT_COLOR_PREFIX = /^(text|caret|decoration|placeholder)-/

export const isTextSwatch = (className: string) =>
  TEXT_COLOR_PREFIX.test(className.slice(className.lastIndexOf(':') + 1))

export const matchSummary = (shown: number, total: number) =>
  total > shown
    ? `Showing ${shown} of ${total} matches. Keep typing or scroll for more.`
    : `${total} ${total === 1 ? 'match' : 'matches'}`
