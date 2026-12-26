'use client'

import type React from 'react'
import { ScenePanel } from '~/components/home/scene/ScenePanel'
import { ChartsScene } from './ChartsScene'

export const ChartsScenePanel: React.FC<{ className?: string }> = ({
  className,
}) => (
  <ScenePanel
    scene={ChartsScene}
    label="charts"
    surface={false}
    className={className}
  />
)
