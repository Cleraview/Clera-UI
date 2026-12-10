import { cva } from 'class-variance-authority'

const glowColors = {
  primary: 'text-(--background-color-ds-primary-bold)',
  success: 'text-(--background-color-ds-success-bold)',
  info: 'text-(--background-color-ds-info-bold)',
  warning: 'text-(--background-color-ds-warning-bold)',
  destructive: 'text-(--background-color-ds-destructive-bold)',
  neutral: 'text-(--background-color-ds-neutral-bold)',
}

export const styles = {
  root: cva(
    'pointer-events-none inset-x-0 z-50 transition-opacity duration-300 ease-out motion-reduce:transition-none',
    {
      variants: {
        strategy: {
          fixed: 'fixed',
          absolute: 'absolute',
        },
        placement: {
          top: 'top-0',
          bottom: 'bottom-0',
        },
        size: {
          sm: 'h-0.5',
          md: 'h-[3px]',
          lg: 'h-1',
        },
        fading: {
          true: 'opacity-0',
          false: 'opacity-100',
        },
      },
      defaultVariants: {
        strategy: 'fixed',
        placement: 'top',
        size: 'md',
        fading: false,
      },
    }
  ),
  bar: cva(
    'relative h-full rounded-r-full transition-[width] duration-300 ease-out motion-reduce:transition-none',
    {
      variants: {
        variant: {
          primary: 'bg-ds-primary-bold',
          success: 'bg-ds-success-bold',
          info: 'bg-ds-info-bold',
          warning: 'bg-ds-warning-bold',
          destructive: 'bg-ds-destructive-bold',
          neutral: 'bg-ds-neutral-bold',
        },
      },
      defaultVariants: {
        variant: 'primary',
      },
    }
  ),
  glow: cva(
    'absolute inset-y-0 right-0 w-12 rounded-full shadow-[2px_0_8px_-1px_currentColor]',
    {
      variants: {
        variant: glowColors,
      },
      defaultVariants: {
        variant: 'primary',
      },
    }
  ),
  spinner: cva('absolute right-space-md', {
    variants: {
      placement: {
        top: 'top-space-md',
        bottom: 'bottom-space-md',
      },
    },
    defaultVariants: {
      placement: 'top',
    },
  }),
}

export default styles
