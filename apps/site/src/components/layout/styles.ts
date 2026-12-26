import { cn } from '@clera/ui/utils'

export const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'

export const iconButton = cn(
  'inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-ds-subtle transition-colors hover:bg-ds-neutral-subtle-hovered hover:text-ds-default',
  focusRing
)
