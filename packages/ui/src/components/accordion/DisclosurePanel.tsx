import type { ReactNode } from 'react'
import { collapseClip, collapseRegion } from '@/components/_core/collapse'
import { cn } from '@/utils/tailwind'
import { contentIndent } from './_utils'
import type { CollapsibleGroupDensity } from '@/contexts/collapsible-group/CollapsibleGroupContext'
import type { AccordionContentStyle, AccordionSize } from './types'
import { bodyBlock, disclosureStyles } from './styles'

interface DisclosurePanelProps {
  id: string
  labelledBy: string
  isOpen: boolean
  isRegion: boolean
  boxed: boolean
  size: AccordionSize
  leadingCount: number
  density?: CollapsibleGroupDensity
  contentStyle: AccordionContentStyle
  className?: string
  children: ReactNode
}

export const DisclosurePanel = ({
  id,
  labelledBy,
  isOpen,
  isRegion,
  boxed,
  size,
  leadingCount,
  density = 'balanced',
  contentStyle,
  className,
  children,
}: DisclosurePanelProps) => {
  const isInset = contentStyle === 'inset'
  return (
    <div
      id={id}
      role={isRegion ? 'region' : undefined}
      aria-labelledby={isRegion ? labelledBy : undefined}
      data-slot="content"
      data-state={isOpen ? 'open' : 'closed'}
      inert={!isOpen || undefined}
      className={collapseRegion({ expanded: isOpen })}
    >
      <div className={cn(collapseClip, disclosureStyles.clipBleed)}>
        <div
          className={cn(
            disclosureStyles.body({ boxed, size }),
            bodyBlock(size, density, boxed)
          )}
        >
          <div
            style={{ marginInlineStart: contentIndent(size, leadingCount) }}
            className={cn(
              isInset && disclosureStyles.inset({ size }),
              className
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
