import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  MenuList,
  Trigger,
} from '@/blocks/landing/previews/components/overlays/_parts'

export const DropdownMenuPreview: React.FC = () => (
  <Stage className="flex-col items-start gap-1 pl-16">
    <Trigger label="Options" />
    <MenuList at={300} />
  </Stage>
)
