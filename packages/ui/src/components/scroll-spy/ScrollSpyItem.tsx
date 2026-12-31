'use client'

import { forwardRef, useEffect, type MouseEvent } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { useScrollSpyContext } from '@/contexts/scroll-spy/ScrollSpyContext'
import { cn } from '@/utils/tailwind'
import type { ScrollSpyItemProps } from './types'
import { scrollSpyStyles } from './styles'

export const ScrollSpyItem = forwardRef<HTMLAnchorElement, ScrollSpyItemProps>(
  ({ target, asChild = false, className, onClick, ...props }, ref) => {
    const { activeId, variant, classNames, onLinkClick, refreshTargets } =
      useScrollSpyContext()
    const Comp = asChild ? Slot : 'a'

    useEffect(() => {
      refreshTargets()
      return refreshTargets
    }, [target, refreshTargets])

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event)
      if (!event.defaultPrevented) onLinkClick(event, target)
    }

    return (
      <Comp
        {...props}
        ref={ref}
        href={`#${target}`}
        data-slot="link"
        data-scroll-spy-target={target}
        aria-current={target === activeId ? 'location' : undefined}
        onClick={handleClick}
        className={cn(
          !asChild && scrollSpyStyles.link({ variant }),
          classNames?.link,
          className
        )}
      />
    )
  }
)

ScrollSpyItem.displayName = 'ScrollSpy.Item'
