'use client'

import { useRef } from 'react'
import type React from 'react'
import { cn } from '@clera/ui/utils'
import { gsap, ScrollTrigger, useGSAP } from '~/utils/motion/gsap'

export interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'section' | 'div' | 'li'
}

const START = 'top 85%'

export const Reveal: React.FC<RevealProps> = ({
  as: Tag = 'div',
  className,
  children,
  ...props
}) => {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(
        '.mp-anim:not([data-inview])',
        ref.current
      )
      if (items.length === 0) return
      ScrollTrigger.batch(items, {
        start: START,
        end: 'max',
        once: true,
        onEnter: batch => {
          batch.forEach(item => item.setAttribute('data-inview', ''))
        },
      })
    },
    { scope: ref, dependencies: [children], revertOnUpdate: true }
  )

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLLIElement>}
      className={cn('reveal', className)}
      {...props}
    >
      {children}
    </Tag>
  )
}
