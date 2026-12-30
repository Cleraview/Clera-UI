import { cva } from 'class-variance-authority'

export const collapseRegion = cva(
  'grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-(--duration-ds-normal) motion-safe:ease-(--ease-ds-standard)',
  {
    variants: {
      expanded: {
        true: 'grid-rows-[1fr] opacity-100',
        false: 'grid-rows-[0fr] opacity-0',
      },
    },
    defaultVariants: { expanded: true },
  }
)

export const collapseClip = 'min-h-0 overflow-hidden'

export const indicatorTurn = cva(
  'shrink-0 motion-safe:transition-transform motion-safe:duration-(--duration-ds-fast) motion-safe:ease-(--ease-ds-standard)',
  {
    variants: {
      direction: {
        down: '',
        right: '',
        plus: '',
      },
      expanded: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { direction: 'down', expanded: true, className: 'rotate-180' },
      { direction: 'right', expanded: true, className: 'rotate-90' },
      { direction: 'plus', expanded: true, className: 'rotate-45' },
    ],
    defaultVariants: { direction: 'down', expanded: false },
  }
)
