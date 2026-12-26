import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  Frame,
  Block,
} from '@/blocks/landing/previews/components/layout/_parts'

export const LayoutPreview: React.FC = () => (
  <Stage>
    <Frame className="grid-cols-[40px_1fr] grid-rows-[14px_1fr_1fr]">
      <Block at={0} className="col-span-2" />
      <Block at={150} className="row-span-2" />
      <Block at={300} className="bg-ds-neutral" />
      <Block at={450} className="bg-ds-neutral" />
    </Frame>
  </Stage>
)
