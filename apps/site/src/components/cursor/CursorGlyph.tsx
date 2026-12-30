import type React from 'react'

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
    <span className="absolute top-5 left-4 rounded-full bg-(--background-color-ds-primary-bold) px-2 py-0.5 text-ds-label-sm whitespace-nowrap text-ds-inverse shadow-sm">
      {name}
    </span>
  </>
)
