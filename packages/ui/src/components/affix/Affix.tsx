'use client'

import {
  forwardRef,
  useImperativeHandle,
  useRef,
  type CSSProperties,
} from 'react'
import { cn } from '@/utils/tailwind'
import { useStuck } from './_hooks/useStuck'
import type { AffixProps } from './types'
import { affixStyles } from './styles'

export const Affix = forwardRef<HTMLDivElement, AffixProps>(
  (
    {
      side = 'top',
      offset = 0,
      disabled = false,
      onStuckChange,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const elementRef = useRef<HTMLDivElement>(null)
    useImperativeHandle(ref, () => elementRef.current as HTMLDivElement)
    const isStuck = useStuck(elementRef, { side, disabled, onStuckChange })
    const offsetStyle = { '--ds-affix-offset': `${offset}px` } as CSSProperties

    return (
      <div
        {...props}
        ref={elementRef}
        data-stuck={isStuck ? '' : undefined}
        style={{ ...offsetStyle, ...style }}
        className={cn(
          affixStyles({ side: disabled ? 'none' : side }),
          className
        )}
      />
    )
  }
)

Affix.displayName = 'Affix'
