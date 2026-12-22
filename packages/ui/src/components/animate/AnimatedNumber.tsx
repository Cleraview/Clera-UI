'use client'

import { forwardRef, useState } from 'react'
import { cn } from '@/utils/tailwind/tailwind'
import { useReducedMotion } from '@/hooks/motion/use-reduced-motion'
import { styles } from './styles'

export interface AnimatedNumberProps extends Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  'children'
> {
  value: number
  format?: (value: number) => React.ReactNode
}

const plain = (value: number) => String(value)

export const AnimatedNumber = forwardRef<HTMLSpanElement, AnimatedNumberProps>(
  ({ value, format = plain, className, style, ...props }, ref) => {
    const reduced = useReducedMotion()
    const [shown, setShown] = useState(value)
    const [step, setStep] = useState(0)
    const [direction, setDirection] = useState<1 | -1>(1)
    const [leaving, setLeaving] = useState<{
      value: number
      step: number
    } | null>(null)

    if (value !== shown) {
      setLeaving({ value: shown, step })
      setDirection(value > shown ? 1 : -1)
      setStep(step + 1)
      setShown(value)
    }

    const animate = step > 0 && !reduced

    return (
      <span
        ref={ref}
        data-testid="animated-number"
        className={cn(styles.number, className)}
        style={{ ['--ds-roll' as string]: direction, ...style }}
        {...props}
      >
        <span
          key={step}
          data-roll={animate ? 'in' : undefined}
          className={styles.numberLayer}
        >
          {format(shown)}
        </span>
        {animate && leaving && (
          <span
            key={`out-${leaving.step}`}
            aria-hidden="true"
            data-roll="out"
            data-testid="animated-number-leaving"
            className={styles.numberLayer}
            onAnimationEnd={() => setLeaving(null)}
          >
            {format(leaving.value)}
          </span>
        )}
      </span>
    )
  }
)

AnimatedNumber.displayName = 'AnimatedNumber'
