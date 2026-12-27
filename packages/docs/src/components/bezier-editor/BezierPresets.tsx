import React from 'react'
import { Button } from '@ui/components/button'
import { Tooltip } from '@ui/components/tooltip'
import type { EasePreset } from '@/components/bezier-editor/_hooks/useEasePresets'
import { BezierThumbnail } from '@/components/bezier-editor/BezierThumbnail'
import { presetTile, sectionHeader } from '@/components/bezier-editor/styles'

export interface BezierPresetsProps {
  presets: EasePreset[]
  selectedValue: string | null
  onSelect: (preset: EasePreset) => void
}

const GROUP_LABELS: Record<EasePreset['group'], string> = {
  token: 'Clera tokens',
  css: 'CSS keywords',
}

const PresetGroup: React.FC<
  BezierPresetsProps & { group: EasePreset['group'] }
> = ({ presets, selectedValue, onSelect, group }) => {
  const items = presets.filter(preset => preset.group === group)
  if (items.length === 0) return null
  const headingId = `bezier-presets-${group}`
  return (
    <section aria-labelledby={headingId}>
      <h3 id={headingId} className={sectionHeader}>
        {GROUP_LABELS[group]}
      </h3>
      <ul className="m-0! grid list-none! grid-cols-4 gap-space-xs p-space-sm!">
        {items.map(preset => {
          const isSelected = preset.value === selectedValue
          return (
            <li key={preset.value} className="m-0!">
              <Tooltip content={preset.label} side="top">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label={preset.label}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(preset)}
                  className={presetTile}
                >
                  <BezierThumbnail
                    points={preset.points}
                    isHighlighted={isSelected}
                    className="size-9"
                  />
                </Button>
              </Tooltip>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export const BezierPresets: React.FC<BezierPresetsProps> = props => (
  <div className="flex flex-col">
    <PresetGroup {...props} group="token" />
    <PresetGroup {...props} group="css" />
  </div>
)
