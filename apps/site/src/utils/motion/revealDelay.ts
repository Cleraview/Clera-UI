import type React from 'react'

export const revealDelay = (ms: number) =>
  ({ '--mp-delay': `${ms}ms` }) as React.CSSProperties
