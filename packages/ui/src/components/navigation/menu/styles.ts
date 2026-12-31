import { cva } from 'class-variance-authority'
import { focusRing } from '@/components/_core/focus'
import { cn } from '@/utils/tailwind'

const navItem = cn(
  'inline-flex h-9 items-center gap-1.5 rounded-md px-space-sm text-ds-body-sm font-medium whitespace-nowrap text-ds-subtle transition-colors outline-none',
  'hover:bg-ds-neutral-subtle-hovered hover:text-ds-default',
  'data-[active]:bg-ds-neutral-subtle data-[active]:text-ds-default',
  focusRing
)

export const styles = {
  root: cva('z-10', {
    variants: { fullWidth: { true: 'static', false: 'relative' } },
    defaultVariants: { fullWidth: false },
  }),
  list: 'flex list-none items-center gap-0.5',
  trigger: cn(
    'group cursor-pointer',
    navItem,
    'data-[state=open]:bg-ds-neutral-subtle data-[state=open]:text-ds-default'
  ),
  chevron:
    'size-3.5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none',
  link: navItem,
  badge:
    'rounded-full bg-ds-primary-bold px-1.5 py-px text-ds-label-xs text-ds-inverse',
  badgeSlot: 'inline-flex shrink-0 items-center',
  viewportPosition: cva('absolute top-full flex', {
    variants: {
      align: {
        start: 'left-0 justify-start',
        center: 'left-1/2 -translate-x-1/2 justify-center',
        end: 'right-0 justify-end',
      },
      fullWidth: {
        true: 'right-0 left-0 translate-x-0 justify-stretch',
        false: 'pt-space-sm',
      },
    },
    defaultVariants: { align: 'start', fullWidth: false },
  }),
  viewport: cva(
    cn(
      'relative h-(--radix-navigation-menu-viewport-height) origin-top overflow-hidden',
      'transition-[width,height] duration-200 motion-reduce:transition-none',
      'data-[state=open]:animate-in data-[state=open]:fade-in',
      'data-[state=closed]:animate-out data-[state=closed]:fade-out',
      'motion-reduce:animate-none'
    ),
    {
      variants: {
        variant: {
          outlined: 'border-ds-default bg-ds-elevation-surface',
          elevated: 'bg-ds-elevation-surface-raised',
        },
        fullWidth: {
          true: 'w-full',
          false: cn(
            'w-(--radix-navigation-menu-viewport-width) rounded-xl shadow-ds-elevation-overlay',
            'data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95'
          ),
        },
      },
      compoundVariants: [
        { variant: 'outlined', fullWidth: false, className: 'border' },
        { variant: 'outlined', fullWidth: true, className: 'border-b' },
        {
          variant: 'elevated',
          fullWidth: true,
          className: 'shadow-ds-elevation-overlay',
        },
      ],
      defaultVariants: { variant: 'outlined', fullWidth: false },
    }
  ),
  content: cva(
    cn(
      'absolute top-0 left-0',
      'data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in',
      'data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out',
      'motion-reduce:animate-none'
    ),
    {
      variants: {
        fullWidth: { true: 'w-full', false: 'w-max p-space-md' },
      },
      defaultVariants: { fullWidth: false },
    }
  ),
  container: 'mx-auto w-full py-space-lg',
  header: 'mb-space-md flex flex-col gap-0.5 px-space-xs',
  headerTitle: 'text-ds-heading-md text-ds-default',
  headerDescription: 'text-ds-body-md text-ds-subtle',
  grid: cva('grid list-none gap-space-xs', {
    variants: {
      columns: {
        1: 'grid-cols-1',
        2: 'grid-cols-2',
        3: 'grid-cols-3',
        4: 'grid-cols-4',
      },
      fullWidth: { true: 'w-full', false: '' },
    },
    compoundVariants: [
      { fullWidth: false, columns: 1, className: 'w-[17rem]' },
      { fullWidth: false, columns: 2, className: 'w-[32rem]' },
      { fullWidth: false, columns: 3, className: 'w-[46rem]' },
      { fullWidth: false, columns: 4, className: 'w-[60rem]' },
    ],
    defaultVariants: { columns: 3, fullWidth: false },
  }),
  mega: cva(
    'grid gap-y-space-xl [&>*:first-child]:pr-space-xl [&>*+*]:border-l [&>*+*]:border-ds-default [&>*+*]:pl-space-xl',
    {
      variants: {
        fullWidth: {
          true: 'w-full grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
          false: 'w-[60rem] grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
        },
      },
      defaultVariants: { fullWidth: false },
    }
  ),
  section: 'flex min-w-0 flex-col gap-space-sm',
  sectionTitle:
    'px-space-xs text-ds-label-sm font-semibold tracking-wide text-ds-subtle uppercase',
  groups: 'grid list-none grid-cols-2 gap-x-space-md gap-y-space-lg',
  group: 'flex flex-col gap-1',
  groupTitle: 'px-space-xs text-ds-label-md font-semibold text-ds-default',
  groupList: 'flex list-none flex-col',
  groupLink: cn(
    'group/link flex flex-col gap-0.5 rounded-md px-space-xs py-1.5 text-ds-subtle outline-none transition-colors',
    'hover:text-ds-default data-[active]:text-ds-default',
    focusRing
  ),
  groupLinkTitle: 'flex items-center gap-space-xs text-ds-body-md',
  groupStatic: 'flex flex-col gap-0.5 px-space-xs py-1.5 text-ds-subtlest',
  underline: cn(
    'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-px',
    'transition-[background-size] duration-300 ease-out motion-reduce:transition-none',
    'group-hover/link:bg-[length:100%_1px] group-focus-visible/link:bg-[length:100%_1px] group-data-[active]/link:bg-[length:100%_1px]'
  ),
  groupLinkDescription: 'text-ds-body-sm text-ds-subtlest',
  viewAll: 'mt-auto pt-space-xs [&>a]:px-space-xs',
  card: cn(
    'group/card flex h-full flex-col gap-space-sm rounded-lg p-space-xs outline-none transition-colors',
    'hover:bg-ds-neutral-subtle-hovered',
    'data-[active]:bg-ds-neutral-subtle',
    focusRing
  ),
  preview:
    'relative aspect-[16/10] overflow-hidden rounded-md border border-ds-default bg-ds-elevation-surface-sunken',
  cardStatic: 'flex h-full flex-col gap-space-sm rounded-lg p-space-xs',
  cardBody: 'flex flex-col gap-0.5 px-space-xs pb-space-xs',
  cardHeader: 'flex items-center gap-space-xs',
  cardIcon: 'size-4 shrink-0 text-ds-subtle',
  cardTitle: 'text-ds-label-md font-semibold text-ds-default',
  cardDescription: 'text-ds-body-sm text-ds-subtlest',
  footer: 'mt-space-sm flex border-t border-ds-default pt-space-sm',
  footerLink: cn(
    'group/link inline-flex items-center gap-1.5 rounded-md px-space-sm py-space-xs text-ds-label-md text-ds-default outline-none',
    focusRing
  ),
  footerStatic:
    'inline-flex items-center gap-1.5 px-space-sm py-space-xs text-ds-label-md text-ds-subtlest',
  footerArrow:
    'size-4 transition-transform group-hover/link:translate-x-0.5 motion-reduce:transition-none',
  drawerNav: 'flex flex-col',
  drawerList: 'flex list-none flex-col gap-space-xl',
  drawerSection: 'flex flex-col gap-space-xs',
  drawerHeading:
    'flex items-center gap-space-xs px-space-sm text-ds-heading-xl text-ds-default',
  drawerLink: cn(
    'flex items-center gap-space-xs rounded-md px-space-sm py-space-sm text-ds-body-xl text-ds-default hover:bg-ds-neutral-subtle-hovered',
    'aria-[current=page]:bg-ds-neutral-subtle aria-[current=page]:font-semibold',
    focusRing
  ),
  drawerStatic:
    'flex items-center gap-space-xs px-space-sm py-space-sm text-ds-body-xl text-ds-subtlest',
  drawerSectionLink: cn(
    'flex items-center gap-space-xs rounded-md px-space-sm py-space-sm text-ds-heading-xl text-ds-default hover:bg-ds-neutral-subtle-hovered',
    'aria-[current=page]:bg-ds-neutral-subtle',
    focusRing
  ),
  drawerSubList: 'flex list-none flex-col gap-0.5',
  drawerTopList: 'flex list-none flex-col',
  drawerTopLink: cn(
    'flex items-center gap-space-sm border-b border-ds-default px-space-xs py-space-md text-ds-heading-2xl text-ds-default transition-colors hover:text-ds-subtle',
    'aria-[current=page]:font-semibold',
    focusRing
  ),
  drawerFooter: 'mt-space-xl flex flex-col gap-space-sm',
  toggle: cn(
    'relative inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-ds-default transition-colors hover:bg-ds-neutral-subtle-hovered',
    focusRing
  ),
  toggleIcon: 'flex w-[18px] flex-col gap-[4px]',
  toggleBar:
    'block h-[2px] w-full rounded-full bg-current transition-[translate,rotate,opacity] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
  toggleTopOpen: 'translate-y-[6px] rotate-45',
  toggleMiddleOpen: 'opacity-0',
  toggleBottomOpen: '-translate-y-[6px] -rotate-45',
  drawerGroupTitle:
    'px-space-sm pt-space-sm text-ds-label-sm font-semibold tracking-wide text-ds-subtle uppercase',
}
