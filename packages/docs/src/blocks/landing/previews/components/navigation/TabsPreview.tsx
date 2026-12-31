import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'

const TABS = ['Overview', 'Activity', 'Settings']

export const TabsPreview: React.FC = () => (
  <Stage>
    <Panel className="w-56 gap-space-sm p-space-sm">
      <span className="flex gap-space-md border-b border-ds-default">
        {TABS.map((tab, index) => (
          <span
            key={tab}
            className={cn(
              '-mb-px border-b-2 pb-1 text-ds-label-xs font-semibold',
              index === 0
                ? 'border-(--border-color-ds-selected) text-ds-default'
                : 'border-transparent text-ds-subtle'
            )}
          >
            {tab}
          </span>
        ))}
      </span>
      {['80%', '64%', '72%'].map((width, index) => (
        <Line
          key={width}
          width={width}
          className="mp-anim mp-rise"
          style={revealDelay(index * 160)}
        />
      ))}
    </Panel>
  </Stage>
)
