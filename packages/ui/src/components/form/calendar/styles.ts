import type { ClassNames, ModifiersClassNames } from 'react-day-picker'
import { focusRing } from '@/components/_core/focus'
import { controlClass } from '@/components/_core/sizes'
import { cn } from '@/utils/tailwind'

export const triggerWrapper = 'w-full min-w-0 [&>input]:cursor-pointer'

export const inputText = 'min-w-0 truncate'

export const content = (extra?: string) =>
  cn(
    'z-[9999] bg-ds-elevation-surface p-space-sm rounded-xl shadow-2xl border border-ds-default',
    extra
  )

const navButton = cn(
  'relative inline-flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors',
  'in-data-[nav-layout=around]:absolute in-data-[nav-layout=around]:top-0 in-data-[nav-layout=around]:h-11',
  'aria-disabled:cursor-default aria-disabled:opacity-50',
  focusRing
)

export const prevButton = cn(
  navButton,
  'ms-space-xs in-data-[nav-layout=around]:start-0'
)

export const nextButton = cn(
  navButton,
  'me-space-xs in-data-[nav-layout=around]:end-0'
)

const focusWithinRing =
  '[&:where(:has(:focus-visible))]:outline-2 [&:where(:has(:focus-visible))]:outline-solid [&:where(:has(:focus-visible))]:outline-offset-2 [&:where(:has(:focus-visible))]:outline-(--border-color-ds-focused)'

export const dropdownRoot = (className?: string) =>
  cn(
    'relative inline-flex items-center overflow-hidden rounded-md border border-ds-input',
    focusWithinRing,
    className
  )

export const dropdownSelect =
  'py-space-xs pl-space-sm pr-space-lg appearance-none hover:bg-ds-neutral-subtle-hovered transition-all duration-200'

export const weekday = (isSun?: boolean) =>
  cn(
    'text-center font-medium text-ds-body-md',
    isSun ? 'text-ds-destructive' : 'text-ds-subtle'
  )

export const monthCaption = (className?: string) =>
  cn(
    'relative flex h-11 items-center justify-between text-[18px] font-bold',
    'in-data-[nav-layout=around]:mx-9 in-data-[nav-layout=around]:justify-center',
    className
  )

export const dropdownNav = (className?: string) =>
  cn('flex items-center gap-2', className)

export const chevronIcon = 'h-6 w-6 text-(--fill-ds-icon-subtle)'

export const selectBase = (className?: string) =>
  cn(
    'bg-transparent text-ds-label-md text-ds-default hover:bg-ds-input-hovered focus:outline-none cursor-pointer',
    className
  )

export const optionClass = 'bg-ds-default'

const selectedDay =
  'bg-ds-primary-bold hover:bg-ds-primary-bold-hovered text-ds-inverse'

export const modifiersClassNames: ModifiersClassNames = {
  weekend: 'text-ds-destructive',
  outside:
    '[&:not([data-selected="true"])]:text-ds-subtlest [&:not([data-selected="true"])]:font-normal',
}

export const getClassNamesCommon = (
  mode: string,
  isSameDayInRange?: boolean
): Partial<ClassNames> => ({
  root: 'relative',
  months: 'relative flex max-w-fit flex-wrap gap-8',
  month: 'relative',
  month_caption: '',
  nav: 'absolute end-0 top-0 flex h-11 items-center',
  caption_label: 'relative inline-flex items-center whitespace-nowrap',
  month_grid: cn(
    'border-separate',
    mode === 'multiple' ? 'border-spacing-1' : 'border-spacing-y-1'
  ),
  week_number: 'size-11 text-center text-ds-body-sm font-normal text-ds-subtle',
  day: cn(
    controlClass('md', 'square', 'text'),
    'rounded-md text-center font-semibold text-ds-default transition',
    'hover:bg-ds-neutral-subtle-hovered'
  ),
  day_button: cn(
    'flex size-10.5 cursor-pointer items-center justify-center rounded-full border-2 border-transparent disabled:cursor-not-allowed',
    focusRing
  ),
  disabled:
    'hover:bg-transparent data-disabled:not-data-selected:text-ds-disabled',
  today: cn(
    'relative font-bold text-ds-primary',
    'after:pointer-events-none after:absolute after:bottom-1.5 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-current'
  ),
  hidden: 'invisible',
  range_start: cn(selectedDay, !isSameDayInRange && 'rounded-e-none'),
  range_middle: 'rounded-none bg-ds-primary',
  range_end: cn(selectedDay, !isSameDayInRange && 'rounded-s-none'),
  selected: cn(
    'font-semibold',
    mode === 'range' ? 'bg-ds-primary' : selectedDay
  ),
  weeks_before_enter: 'animate-ds-fade-in',
  weeks_before_exit: 'animate-ds-fade-out',
  weeks_after_enter: 'animate-ds-fade-in',
  weeks_after_exit: 'animate-ds-fade-out',
  caption_before_enter: 'animate-ds-fade-in',
  caption_before_exit: 'animate-ds-fade-out',
  caption_after_enter: 'animate-ds-fade-in',
  caption_after_exit: 'animate-ds-fade-out',
})
