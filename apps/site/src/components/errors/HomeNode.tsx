import Link from 'next/link'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import { CursorGlyph } from '~/components/home/canvas/DemoCursor'
import { focusRing } from '~/components/layout/styles'

export const HomeNode: React.FC<{ start: number }> = ({ start }) => {
  const timing = { '--error-start': `${start}ms` } as React.CSSProperties

  return (
    <div className="relative flex flex-col items-center">
      <span
        aria-hidden
        className="h-12 border-l-2 border-dashed border-ds-bold"
      />
      <div className="relative">
        <Link
          href="/"
          style={timing}
          className={cn(
            'error-node group/home inline-flex items-center gap-space-xs rounded-sm py-space-xs text-body-lg font-semibold text-ds-default underline decoration-transparent decoration-2 underline-offset-4 transition-[text-decoration-color] hover:decoration-current! focus-visible:decoration-current!',
            focusRing
          )}
        >
          Take me home
          <FiArrowRight
            aria-hidden
            className="size-4 transition-transform duration-200 group-hover/home:translate-x-0.5 motion-reduce:transition-none"
          />
        </Link>
        <div
          aria-hidden
          className="error-cursor pointer-events-none absolute top-0 left-0"
          style={
            { ...timing, '--error-cursor-x': '96px' } as React.CSSProperties
          }
        >
          <div className="relative">
            <CursorGlyph name="You" />
          </div>
        </div>
      </div>
    </div>
  )
}
