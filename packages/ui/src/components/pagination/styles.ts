import { elementHeights } from '@/components/_core/element-config'
import { cn } from '@/utils/tailwind'

export type PaginationSize = keyof typeof elementHeights

const linkSizes = {
  xs: cn(elementHeights.xs, 'min-w-6 px-1 text-label-xs'),
  sm: cn(elementHeights.sm, 'min-w-8 px-1.5 text-label-sm'),
  md: cn(elementHeights.md, 'min-w-9 px-2 text-label-md'),
  lg: cn(elementHeights.lg, 'min-w-10 px-2 text-label-lg'),
  xl: cn(elementHeights.xl, 'min-w-12 px-2.5 text-label-xl'),
} as const satisfies Record<PaginationSize, string>

const navSizes = {
  xs: 'gap-0.5 pl-1.5 pr-2',
  sm: 'gap-1 pl-2 pr-2.5',
  md: 'gap-1 pl-2.5 pr-3',
  lg: 'gap-1.5 pl-3 pr-3.5',
  xl: 'gap-1.5 pl-3.5 pr-4',
} as const satisfies Record<PaginationSize, string>

const navNextSizes = {
  xs: 'gap-0.5 pl-2 pr-1.5',
  sm: 'gap-1 pl-2.5 pr-2',
  md: 'gap-1 pl-3 pr-2.5',
  lg: 'gap-1.5 pl-3.5 pr-3',
  xl: 'gap-1.5 pl-4 pr-3.5',
} as const satisfies Record<PaginationSize, string>

const ellipsisSizes = {
  xs: cn(elementHeights.xs, 'w-6'),
  sm: cn(elementHeights.sm, 'w-8'),
  md: cn(elementHeights.md, 'w-9'),
  lg: cn(elementHeights.lg, 'w-10'),
  xl: cn(elementHeights.xl, 'w-12'),
} as const satisfies Record<PaginationSize, string>

const iconSizes = {
  xs: 'h-3 w-3',
  sm: 'h-3.5 w-3.5',
  md: 'h-3.5 w-3.5',
  lg: 'h-4 w-4',
  xl: 'h-5 w-5',
} as const satisfies Record<PaginationSize, string>

export const styles = {
  root: 'mx-auto flex w-full justify-center',
  content: 'flex flex-row items-center gap-1',
  item: '',
  linkBase:
    'flex items-center justify-center rounded-md font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ds-brand/20 select-none',
  linkTextDefault: 'text-ds-default',
  linkSizes,
  linkActive:
    'bg-ds-selected-bold text-ds-inverse dark:text-ds-default cursor-default',
  linkDisabled: 'cursor-not-allowed opacity-50',
  linkHover: 'hover:bg-ds-neutral-subtle-hovered',
  linkPrevSizes: navSizes,
  linkNextSizes: navNextSizes,
  ellipsis: 'flex items-center justify-center text-ds-subtle',
  ellipsisSizes,
  ellipsisIcon: iconSizes,
  chevronIcon: iconSizes,
}

export default styles
