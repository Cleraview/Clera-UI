import type React from 'react'

export const errorTiming = (start: number) =>
  ({ '--error-start': `${start}ms` }) as React.CSSProperties
