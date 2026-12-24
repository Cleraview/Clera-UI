import type React from 'react'
import { FiMousePointer } from 'react-icons/fi'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { MenuList } from '@/blocks/landing/previews/components/overlays/_parts'

export const ContextMenuPreview: React.FC = () => (
  <Stage className="items-start justify-start pt-space-lg pl-20">
    <span className="relative">
      <FiMousePointer className="size-4 text-ds-default" />
      <span className="absolute top-3 left-3">
        <MenuList at={250} rows={3} active={0} />
      </span>
    </span>
  </Stage>
)
