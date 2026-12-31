import { cva } from 'class-variance-authority'

const line = 'w-full border-s border-ds-default ps-space-md'
const column = 'flex flex-col'

export const scrollSpyStyles = {
  root: cva('relative min-w-0 text-ds-subtle', {
    variants: {
      variant: {
        line,
        plain: 'w-full',
        pill: 'isolate w-full',
        progress: line,
        ticks: 'h-[calc(var(--ds-scroll-spy-rows)*0.75rem+1rem)] w-12',
        dots: 'w-6',
        bar: 'flex w-full items-center overflow-x-auto overscroll-x-contain border-b border-ds-default [scrollbar-width:none]',
      },
      align: { start: '', end: '' },
      size: { sm: 'text-ds-body-sm', md: 'text-ds-body-md' },
    },
    compoundVariants: [
      { variant: ['ticks', 'dots'], align: 'end', class: 'ms-auto' },
    ],
  }),
  title: cva('font-semibold text-ds-default', {
    variants: {
      variant: {
        line: 'mb-space-xs',
        plain: 'mb-space-xs',
        pill: 'mb-space-xs px-space-sm',
        progress: 'mb-space-xs',
        ticks: '',
        dots: 'sr-only',
        bar: 'shrink-0 pe-space-sm',
      },
    },
  }),
  list: cva('', {
    variants: {
      variant: {
        line: column,
        plain: column,
        pill: column,
        progress: column,
        ticks: column,
        dots: 'flex flex-col gap-3',
        bar: 'flex',
      },
      isNested: { true: '', false: '' },
    },
    compoundVariants: [
      {
        variant: ['line', 'plain', 'pill', 'progress'],
        isNested: true,
        class: 'ps-space-sm',
      },
    ],
  }),
  item: cva('', {
    variants: {
      variant: {
        line: '',
        plain: '',
        pill: '',
        progress: '',
        ticks: '',
        dots: 'flex flex-col gap-3',
        bar: 'flex shrink-0',
      },
    },
  }),
  link: cva(
    'block rounded-sm font-medium transition-colors duration-150 hover:text-ds-default focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused) aria-[current=location]:text-ds-selected motion-reduce:transition-none',
    {
      variants: {
        variant: {
          line: 'py-1',
          plain: 'py-1',
          pill: 'rounded-md px-space-sm py-1.5',
          progress: 'py-1',
          ticks: '',
          dots: '',
          bar: 'px-space-sm py-2.5 whitespace-nowrap focus-visible:-outline-offset-2',
        },
      },
    }
  ),
  indicator: cva(
    'pointer-events-none absolute bg-ds-selected-bold motion-reduce:transition-none',
    {
      variants: {
        variant: {
          line: '-start-0.5 top-(--ds-scroll-spy-top) h-(--ds-scroll-spy-height) w-[3px] rounded-full transition-[top,height] duration-200',
          plain: '',
          pill: 'inset-x-0 top-(--ds-scroll-spy-top) -z-10 h-(--ds-scroll-spy-height) rounded-md bg-ds-selected transition-[top,height] duration-200',
          progress:
            '-start-0.5 top-0 h-(--ds-scroll-spy-height) w-[3px] rounded-full',
          ticks: '',
          dots: 'inset-x-0 top-(--ds-scroll-spy-top) mx-auto h-(--ds-scroll-spy-height) w-(--ds-scroll-spy-size) rounded-full transition-colors duration-300',
          bar: 'bottom-0 left-(--ds-scroll-spy-left) h-0.5 w-(--ds-scroll-spy-width) rounded-full transition-[left,width] duration-200',
        },
      },
    }
  ),
}

export const scrollSpyDotsStyles = {
  link: 'relative flex size-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)',
  dot: 'size-3 rounded-full bg-(--border-color-ds-input)',
  label: cva(
    'pointer-events-none absolute top-1/2 z-10 w-max max-w-56 -translate-y-1/2 rounded-md bg-ds-neutral-bold px-space-sm py-space-xs font-medium text-ds-inverse opacity-0 shadow-md transition-opacity duration-(--duration-ds-fast) before:absolute before:inset-y-0 before:w-2 data-open:pointer-events-auto data-open:opacity-100 motion-reduce:transition-none',
    {
      variants: {
        align: {
          start: 'start-full ms-2 text-start before:-start-2',
          end: 'end-full me-2 text-end before:-end-2',
        },
      },
    }
  ),
}

export const scrollSpyTicksStyles = {
  tapArea: 'absolute inset-0 z-10',
  panel: cva(
    'absolute top-0 z-10 flex w-max max-w-72 flex-col overscroll-contain rounded-md p-2 data-open:max-h-[calc(100dvh-2rem)] data-open:overflow-y-auto data-open:bg-ds-elevation-surface data-open:shadow-[0_0_12px_12px_var(--background-color-ds-elevation-surface)]',
    { variants: { align: { start: 'start-0', end: 'end-0' } } }
  ),
  title: cva(
    'h-0 w-0 overflow-hidden font-semibold whitespace-nowrap text-ds-default opacity-0 transition-[height,opacity] duration-(--duration-ds-normal) ease-(--ease-ds-standard) data-open:h-7 data-open:w-auto data-open:opacity-100 motion-reduce:transition-none',
    { variants: { align: { start: 'text-start', end: 'text-end' } } }
  ),
  link: cva(
    'flex min-h-3 items-center justify-end rounded-sm font-medium transition-[min-height,color] duration-(--duration-ds-normal) ease-(--ease-ds-standard) hover:text-ds-default focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused) aria-[current=location]:text-ds-selected data-open:min-h-7 motion-reduce:transition-none',
    { variants: { align: { start: 'flex-row-reverse', end: 'flex-row' } } }
  ),
  label: cva(
    'h-0 w-0 min-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-opacity duration-(--duration-ds-normal) data-open:h-auto data-open:w-auto data-open:whitespace-normal data-open:opacity-100 motion-reduce:transition-none',
    {
      variants: {
        align: {
          start: 'text-start data-open:ms-3',
          end: 'text-end data-open:me-3',
        },
      },
    }
  ),
  tick: cva(
    'h-[calc(2px+var(--ds-scroll-spy-near,0)*2px)] shrink-0 rounded-full bg-[color-mix(in_oklab,var(--text-color-ds-default)_calc(var(--ds-scroll-spy-near,0)*100%),var(--border-color-ds-input))] transition-[width,height,background-color] duration-(--duration-ds-fast) ease-out data-active:w-[calc(2rem+var(--ds-scroll-spy-near,0)*0.5rem)] data-active:bg-ds-selected-bold motion-reduce:transition-none forced-colors:bg-[CanvasText]',
    {
      variants: {
        isNested: {
          true: 'w-[calc(0.875rem+var(--ds-scroll-spy-near,0)*1rem)]',
          false: 'w-[calc(1.25rem+var(--ds-scroll-spy-near,0)*1rem)]',
        },
      },
    }
  ),
}
