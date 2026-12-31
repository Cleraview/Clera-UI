import { forwardRef, type CSSProperties } from 'react'
import { cn } from '@/utils/tailwind'
import type { ActiveLinkBox } from './_hooks/useActiveLink'
import type { ScrollSpyVariant } from './types'
import { scrollSpyStyles } from './styles'

interface ScrollSpyIndicatorProps {
  variant: ScrollSpyVariant
  box: ActiveLinkBox | null
  className?: string
}

const toStyle = (box: ActiveLinkBox | null) =>
  box
    ? ({
        '--ds-scroll-spy-top': `${box.top}px`,
        '--ds-scroll-spy-height': `${box.height}px`,
        '--ds-scroll-spy-left': `${box.left}px`,
        '--ds-scroll-spy-width': `${box.width}px`,
      } as CSSProperties)
    : undefined

export const ScrollSpyIndicator = forwardRef<
  HTMLSpanElement,
  ScrollSpyIndicatorProps
>(({ variant, box, className }, ref) => (
  <span
    ref={ref}
    aria-hidden
    data-slot="indicator"
    style={toStyle(box)}
    className={cn(scrollSpyStyles.indicator({ variant }), className)}
  />
))

ScrollSpyIndicator.displayName = 'ScrollSpyIndicator'
