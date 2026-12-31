import type React from 'react'
import { FiChevronRight } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const BreadcrumbPreview: React.FC = () => (
  <Stage className="gap-1 text-ds-label-sm">
    {['Home', 'Docs', 'Button'].map((crumb, index, all) => (
      <span
        key={crumb}
        className="mp-anim mp-rise flex items-center gap-1"
        style={revealDelay(index * 200)}
      >
        <span
          className={cn(
            index === all.length - 1
              ? 'font-semibold text-ds-default'
              : 'text-ds-link underline underline-offset-2'
          )}
        >
          {crumb}
        </span>
        {index < all.length - 1 && (
          <FiChevronRight className="size-3 text-ds-subtle" />
        )}
      </span>
    ))}
  </Stage>
)
