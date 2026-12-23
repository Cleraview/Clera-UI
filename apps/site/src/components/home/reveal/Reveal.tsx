'use client'

import { useRef, useState } from 'react'
import type React from 'react'
import { cn } from '@clera/ui/utils'
import { ScrollTrigger, useGSAP } from '~/utils/gsap'

export interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'section' | 'div' | 'li'
  offset?: number
}

export const Reveal: React.FC<RevealProps> = ({
  as: Tag = 'div',
  offset = 120,
  className,
  children,
  ...props
}) => {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: `top bottom-=${offset}`,
        once: true,
        onEnter: () => setInView(true),
      })
    },
    { scope: ref, dependencies: [offset] }
  )

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLLIElement>}
      data-inview={inView || undefined}
      className={cn('reveal', className)}
      {...props}
    >
      {children}
    </Tag>
  )
}
