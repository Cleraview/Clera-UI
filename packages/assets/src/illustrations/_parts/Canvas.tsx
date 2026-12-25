import type React from 'react'

export const Canvas: React.FC<{
  viewBox?: string
  children: React.ReactNode
}> = ({ viewBox = '0 0 360 280', children }) => (
  <svg
    viewBox={viewBox}
    className="absolute inset-0 m-auto h-full w-full max-w-[380px] overflow-visible"
    aria-hidden
  >
    {children}
  </svg>
)
