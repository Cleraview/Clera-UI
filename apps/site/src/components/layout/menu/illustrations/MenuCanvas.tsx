import type React from 'react'
import { Canvas } from '@clera/docs/blocks/landing/illustrations/_parts'

export const MenuCanvas: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <Canvas viewBox="0 0 240 150">{children}</Canvas>
