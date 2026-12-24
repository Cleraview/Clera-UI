import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { SearchPanel } from '@/blocks/landing/previews/components/overlays/_parts'

export const CommandPreview: React.FC = () => (
  <Stage>
    <SearchPanel query="Open settings" />
  </Stage>
)
