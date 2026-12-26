import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  Frame,
  Block,
} from '@/blocks/landing/previews/components/layout/_parts'

export const PanelPreview: React.FC = () => (
  <Stage>
    <Frame className="grid-cols-[1fr_4px_64px] grid-rows-[1fr_28px]">
      <Block at={0} className="bg-ds-neutral" />
      <span className="row-span-2 flex items-center justify-center">
        <span className="h-5 w-1 rounded-full bg-ds-neutral-bold opacity-40" />
      </span>
      <Block at={250} className="row-span-2" />
      <Block at={450} />
    </Frame>
  </Stage>
)
