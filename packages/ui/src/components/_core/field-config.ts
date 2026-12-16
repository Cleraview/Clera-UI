import { cn } from '@/utils/tailwind'
import { controlSizes } from './sizes'

export type FieldSize = 'sm' | 'md' | 'lg'
export type FieldState = 'default' | 'focused' | 'error' | 'disabled'

const fieldMetrics = {
  sm: {
    py: 'py-1.5',
    labelOffset: 'translate-y-1.5',
    inset: 'px-2.5',
    insetLeft: 'pl-2.5',
    insetRight: 'pr-2.5',
    labelActive: 'px-4',
    iconLeft: 'left-2.5',
    iconRight: 'right-2.5',
    withIconLeft: 'pl-7.5',
    withIconRight: 'pr-7.5',
  },
  md: {
    py: 'py-1.5',
    labelOffset: 'translate-y-1.5',
    inset: 'px-3',
    insetLeft: 'pl-3',
    insetRight: 'pr-3',
    labelActive: 'px-4.5',
    iconLeft: 'left-3',
    iconRight: 'right-3',
    withIconLeft: 'pl-8.5',
    withIconRight: 'pr-8.5',
  },
  lg: {
    py: 'py-2',
    labelOffset: 'translate-y-2',
    inset: 'px-4',
    insetLeft: 'pl-4',
    insetRight: 'pr-4',
    labelActive: 'px-5.5',
    iconLeft: 'left-4',
    iconRight: 'right-4',
    withIconLeft: 'pl-10',
    withIconRight: 'pr-10',
  },
} as const satisfies Record<FieldSize, Record<string, string>>

const bySize = (build: (size: FieldSize) => string) =>
  ({ sm: build('sm'), md: build('md'), lg: build('lg') }) as Record<
    FieldSize,
    string
  >

export const fieldHorizontalPadding = bySize(size => fieldMetrics[size].inset)

export const floatingLabelBase = bySize(size =>
  cn(fieldMetrics[size].inset, fieldMetrics[size].labelOffset)
)

export const floatingLabelActive = bySize(size =>
  cn(fieldMetrics[size].labelActive, '-translate-y-1.5')
)

export const floatingLabelBaseText = bySize(size => controlSizes[size].text)

export const floatingLabelTextActive = bySize(() => controlSizes.sm.text)

export const fieldPaddings = bySize(size =>
  cn(fieldMetrics[size].py, fieldMetrics[size].inset)
)

export const fieldIconPosition = {
  left: bySize(size => fieldMetrics[size].iconLeft),
  right: bySize(size => fieldMetrics[size].iconRight),
}

export const fieldPaddingsWithIcon = bySize(size =>
  cn(
    fieldMetrics[size].py,
    fieldMetrics[size].withIconLeft,
    fieldMetrics[size].insetRight
  )
)

export const fieldPaddingsWithIconRight = bySize(size =>
  cn(
    fieldMetrics[size].py,
    fieldMetrics[size].insetLeft,
    fieldMetrics[size].withIconRight
  )
)

export const floatingLabelBaseWithIcon: Record<
  'left' | 'right',
  Record<FieldSize, string>
> = {
  left: bySize(size =>
    cn(
      fieldMetrics[size].withIconLeft,
      fieldMetrics[size].insetRight,
      fieldMetrics[size].labelOffset
    )
  ),
  right: bySize(size =>
    cn(
      fieldMetrics[size].insetLeft,
      fieldMetrics[size].withIconRight,
      fieldMetrics[size].labelOffset
    )
  ),
}

export const fieldStateStyles: Record<
  FieldState,
  { label: string; border: string; text: string }
> = {
  default: {
    label: 'text-ds-subtlest',
    border: 'border-2 border-ds-input',
    text: 'text-ds-default',
  },
  focused: {
    label: 'text-ds-accent-violet',
    border: 'border-2 border-ds-focused',
    text: 'text-ds-default',
  },
  error: {
    label: 'text-ds-destructive',
    border: 'border-2 border-ds-destructive',
    text: 'text-ds-destructive',
  },
  disabled: {
    label: 'text-ds-disabled',
    border: 'border-2 border-ds-disabled',
    text: 'text-ds-disabled',
  },
}
