import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  Scrim,
  SearchPanel,
} from '@/blocks/landing/previews/components/overlays/_parts'

export const SearchDialogPreview: React.FC = () => (
  <Stage>
    <Scrim className="opacity-60" />
    <span className="relative">
      <SearchPanel query="button" tree />
    </span>
  </Stage>
)
