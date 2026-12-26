import type React from 'react'

export interface DemoCursorRefs {
  cursor: React.RefObject<HTMLDivElement | null>
  arrow: React.RefObject<SVGSVGElement | null>
  ripple: React.RefObject<HTMLSpanElement | null>
}

export const CursorGlyph: React.FC<{
  name: string
  arrowRef?: React.Ref<SVGSVGElement>
}> = ({ name, arrowRef }) => (
  <>
    <svg
      ref={arrowRef}
      width="22"
      height="24"
      viewBox="0 0 22 24"
      className="origin-top-left drop-shadow-md"
    >
      <path
        d="M2 2 L19 11.5 L11 13.5 L7.5 21 Z"
        fill="var(--background-color-ds-primary-bold)"
        stroke="var(--background-color-ds-elevation-surface)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
    <span className="absolute top-5 left-4 rounded-full bg-(--background-color-ds-primary-bold) px-2 py-0.5 text-label-sm whitespace-nowrap text-ds-inverse shadow-sm">
      {name}
    </span>
  </>
)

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
