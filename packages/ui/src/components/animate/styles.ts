import { cva } from 'class-variance-authority'

export const ANIMATE_PRESETS = [
  'fade',
  'scale',
  'pop',
  'slide-up',
  'slide-down',
  'slide-left',
  'slide-right',
  'spin',
] as const

const slide =
  'data-[state=entering]:animate-ds-slide-in data-[state=exiting]:animate-ds-slide-out'

export const styles = {
  animate: cva('motion-reduce:animate-none!', {
    variants: {
      preset: {
        fade: 'data-[state=entering]:animate-ds-fade-in data-[state=exiting]:animate-ds-fade-out',
        scale:
          'data-[state=entering]:animate-ds-scale-in data-[state=exiting]:animate-ds-scale-out',
        pop: 'data-[state=entering]:animate-ds-pop-in data-[state=exiting]:animate-ds-scale-out',
        'slide-up': `${slide} [--ds-motion-y:8px]`,
        'slide-down': `${slide} [--ds-motion-y:-8px]`,
        'slide-left': `${slide} [--ds-motion-x:8px]`,
        'slide-right': `${slide} [--ds-motion-x:-8px]`,
        spin: 'animate-spin data-[state=exiting]:animate-ds-fade-out',
      },
    },
    defaultVariants: { preset: 'fade' },
  }),
  number: 'relative inline-grid overflow-hidden align-bottom tabular-nums',
  numberLayer:
    '[grid-area:1/1] motion-reduce:animate-none! data-[roll=in]:animate-ds-roll-in data-[roll=out]:animate-ds-roll-out',
  burst:
    'pointer-events-none absolute inset-0 flex items-center justify-center motion-reduce:hidden',
  burstRing:
    'absolute size-full rounded-full border-solid border-current animate-ds-burst-ring',
  burstDot: 'absolute size-1 rounded-full animate-ds-burst-dot',
}
