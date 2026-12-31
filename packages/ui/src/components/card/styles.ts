import { cva } from 'class-variance-authority'

export const textHeadingSizeMap = {
  md: 'text-ds-heading-md',
  lg: 'text-ds-heading-lg',
  xl: 'text-ds-heading-xl',
  '2xl': 'text-ds-heading-2xl',
  '3xl': 'text-ds-heading-3xl',
  '4xl': 'text-ds-heading-4xl',
}

export const textSizeMap = {
  sm: 'text-ds-body-sm',
  md: 'text-ds-body-md',
  lg: 'text-ds-body-lg',
}

export const styles = {
  card: cva('', {
    variants: {
      roundedSize: {
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-2xl',
        xl: 'rounded-4xl',
      },
      thunmbnailRoundedSize: {
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-2xl',
        xl: 'rounded-4xl',
      },
      titleSize: textHeadingSizeMap,
      descriptionSize: textSizeMap,
      footerActionSize: textSizeMap,
      paddingAxis: {
        all: 'axis-all',
        y: 'axis-y',
      },
      shadow: {
        none: 'shadow-none',
        sm: 'shadow-sm',
        md: 'shadow-md',
        lg: 'shadow-lg',
        xl: 'shadow-xl',
      },
      padding: {
        sm: null,
        md: null,
        lg: null,
        xl: null,
      },
      hasFooterAction: {
        true: '',
      },
      bordered: {
        true: 'border border-ds-default bg-ds-elevation-surface',
      },
    },
    compoundVariants: [
      {
        shadow: ['sm', 'md', 'lg', 'xl'],
        class: 'shadow-default',
      },
      { padding: 'sm', paddingAxis: 'all', class: 'p-space-sm' },
      { padding: 'sm', paddingAxis: 'y', class: 'py-space-sm' },
      { padding: 'md', paddingAxis: 'all', class: 'p-space-md' },
      { padding: 'md', paddingAxis: 'y', class: 'py-space-md' },
      { padding: 'lg', paddingAxis: 'all', class: 'p-space-lg' },
      { padding: 'lg', paddingAxis: 'y', class: 'py-space-lg' },
      { padding: 'xl', paddingAxis: 'all', class: 'p-space-xl' },
      { padding: 'xl', paddingAxis: 'y', class: 'py-space-xl' },
    ],
  }),

  footerActionWrapper: cva(
    'transition-translate duration-300 ease-in-out motion-reduce:transition-none',
    {
      variants: {
        hasFooterAction: {
          true: '',
        },
        footerActionSize: {
          sm: 'h-[1.4rem]',
          md: 'h-[1.7rem]',
          lg: 'h-[1.7rem]',
        },
      },
      compoundVariants: [
        {
          hasFooterAction: true,
          footerActionSize: ['sm', 'md'],
          class: 'group-hover:-translate-y-6',
        },
        {
          hasFooterAction: true,
          footerActionSize: ['lg'],
          class: 'group-hover:-translate-y-7',
        },
      ],
    }
  ),
  root: 'group group/card w-full relative overflow-hidden',
  linked:
    'transition-transform duration-200 ease-out motion-safe:hover:scale-[1.02] motion-safe:has-[>a:focus-visible]:scale-[1.02] motion-reduce:transition-none',
  media: cva('relative w-full overflow-hidden', {
    variants: {
      decorative: { true: 'pointer-events-none select-none', false: '' },
    },
    defaultVariants: { decorative: false },
  }),
  link: 'absolute inset-0 rounded-[inherit]',
  linkFocus: 'focus-visible:outline-offset-[-2px]',
  contentWrapper: 'transition-all space-y-gap-md',
  contentInner: 'flex flex-col',
  titleDescriptionContainer: 'space-y-gap-xs',
  title: 'text-ds-default line-clamp-2',
  description: 'text-ds-subtle line-clamp-3',
  extended: 'text-ds-subtle line-clamp-3',
  badgeInline: 'inline-flex items-center self-start',
  footerContainer: 'overflow-hidden',
  metaItemsContainer: 'flex gap-space-sm text-ds-subtlest',
  footerActionLabelWrapper: 'relative',
  footerActionLabel: 'text-ds-primary',
  footerCustom: 'relative',
  thumbnailWrapper:
    'relative w-full aspect-[16/9] overflow-hidden pointer-events-none',
  thumbnailImage: 'w-full h-full absolute inset-0 m-auto object-cover',
  badgeOverride: 'p-0! text-ds-primary!',
  badgeSpacingMap: {
    xs: 'mb-space-xs',
    sm: 'mb-space-sm',
    md: 'mb-space-md',
    lg: 'mb-space-lg',
  },
  titleSpacingMap: {
    xs: 'space-y-gap-xs',
    sm: 'space-y-gap-sm',
    md: 'space-y-gap-md',
    lg: 'space-y-gap-lg',
  },
  contentSpacingMap: {
    xs: 'gap-space-xs',
    sm: 'gap-space-sm',
    md: 'gap-space-md',
    lg: 'gap-space-lg',
  },
}
