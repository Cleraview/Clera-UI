import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Message } from '@/blocks/landing/previews/components/chat/_parts'

export const BubblePreview: React.FC = () => (
  <Stage>
    <span className="flex w-52 flex-col gap-1.5">
      <Message width="70%" at={0} />
      <Message width="55%" mine at={350} />
      <Message width="45%" at={700} />
    </span>
  </Stage>
)
