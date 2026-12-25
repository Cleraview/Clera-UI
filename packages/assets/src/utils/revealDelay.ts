import type React from 'react'

export const revealDelay = (milliseconds: number) =>
  ({ '--mp-delay': `${milliseconds}ms` }) as React.CSSProperties
