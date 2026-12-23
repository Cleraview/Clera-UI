import type React from 'react'
import { CursorGlyph } from '~/components/cursor/CursorGlyph'

export interface DemoCursorRefs {
  cursor: React.RefObject<HTMLDivElement | null>
  arrow: React.RefObject<SVGSVGElement | null>
  ripple: React.RefObject<HTMLSpanElement | null>
}

export const DemoCursor: React.FC<{ refs: DemoCursorRefs; name: string }> = ({
  refs,
  name,
}) => (
  <div
    ref={refs.cursor}
    className="pointer-events-none absolute top-0 left-0 z-20 will-change-transform"
    style={{ transform: 'translate(-80px, 360px)' }}
  >
    <span
      ref={refs.ripple}
      className="absolute -top-4 -left-4 size-8 rounded-full border-2 border-(--background-color-ds-primary-bold) opacity-0"
    />
    <CursorGlyph name={name} arrowRef={refs.arrow} />
  </div>
)
