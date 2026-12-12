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
  progress: 'h-full',
  track: 'h-full rounded-none bg-transparent',
  indicator: 'rounded-l-none motion-reduce:transition-none',
  glow: cva(
    'absolute inset-y-0 w-12 -translate-x-full rounded-full shadow-[2px_0_8px_-1px_currentColor] transition-[left] duration-300 ease-out motion-reduce:transition-none',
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
