import type React from 'react'
import { CursorGlyph } from '~/components/cursor/CursorGlyph'

export const errorActionClass =
  'error-node group/action inline-flex cursor-pointer items-center gap-space-xs rounded-sm py-space-xs text-body-lg font-semibold text-ds-default underline decoration-transparent decoration-2 underline-offset-4 transition-[text-decoration-color] hover:decoration-current! focus-visible:decoration-current!'

export const errorTiming = (start: number) =>
  ({ '--error-start': `${start}ms` }) as React.CSSProperties

export const ErrorNode: React.FC<{
  start: number
  children: React.ReactNode
}> = ({ start, children }) => (
  <div className="relative flex flex-col items-center">
    <span
      aria-hidden
      className="h-12 border-l-2 border-dashed border-ds-bold"
    />
    <div className="relative">
      {children}
      <div
        aria-hidden
        className="error-cursor pointer-events-none absolute top-0 left-0"
        style={
          {
            ...errorTiming(start),
            '--error-cursor-x': '96px',
          } as React.CSSProperties
        }
      >
        <div className="relative">
          <CursorGlyph name="You" />
        </div>
      </div>
    </div>
  </div>
)
