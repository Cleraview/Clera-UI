import type { CSSProperties } from 'react'
import type { CanvasBackground } from '@/contexts/canvas-preferences/CanvasPreferencesContext'

const SURFACE = 'var(--background-color-ds-elevation-surface)'
const CHECKER = 'var(--background-color-ds-neutral)'
const MAJOR_LINE = 'var(--border-color-ds-default)'
const MINOR_LINE =
  'color-mix(in srgb, var(--border-color-ds-default) 45%, transparent)'
const DOT = 'var(--border-color-ds-default)'

const gridLines = (color: string) =>
  `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`

export const CANVAS_BACKGROUNDS: Record<CanvasBackground, CSSProperties> = {
  surface: { backgroundColor: SURFACE },
  checker: {
    backgroundColor: SURFACE,
    backgroundImage: `conic-gradient(${CHECKER} 25%, transparent 0 50%, ${CHECKER} 0 75%, transparent 0)`,
    backgroundSize: '20px 20px',
  },
  grid: {
    backgroundColor: SURFACE,
    backgroundImage: `${gridLines(MAJOR_LINE)}, ${gridLines(MINOR_LINE)}`,
    backgroundSize: '32px 32px, 32px 32px, 8px 8px, 8px 8px',
    backgroundPosition: '-1px -1px',
  },
  dots: {
    backgroundColor: SURFACE,
    backgroundImage: `radial-gradient(circle, ${DOT} 1.2px, transparent 1.8px)`,
    backgroundSize: '16px 16px',
    backgroundPosition: '8px 8px',
  },
}

const SWATCH_SCALE: Partial<Record<CanvasBackground, CSSProperties>> = {
  checker: { backgroundSize: '8px 8px' },
  grid: {
    backgroundImage: gridLines(MAJOR_LINE),
    backgroundSize: '5px 5px',
    backgroundPosition: '-1px -1px',
  },
  dots: { backgroundSize: '5px 5px', backgroundPosition: '0 0' },
}

export const swatchBackground = (
  background: CanvasBackground
): CSSProperties => ({
  ...CANVAS_BACKGROUNDS[background],
  ...SWATCH_SCALE[background],
})
