'use client'

import React from 'react'
import { Button } from '@ui/components/button'
import { Switch } from '@ui/components/form/switch'
import type { CanvasPreferencesValue } from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import type {
  CanvasOptionValue,
  CanvasOptionValues,
} from '@/utils/canvas-preferences/types'
import { BackgroundSwatch } from '@/blocks/canvas/BackgroundSwatch'
import { PreferenceGroup } from '@/blocks/canvas/PreferenceGroup'
import { StoryOptionGroups } from '@/blocks/canvas/StoryOptionGroups'
import type { CanvasOptionGroup } from '@/blocks/canvas/_utils/storyOptions'
import {
  BACKGROUND_OPTIONS,
  DIRECTION_OPTIONS,
  PADDING_OPTIONS,
  THEME_OPTIONS,
} from '@/blocks/canvas/_utils/canvasOptions'
import { preferenceSection } from '@/blocks/canvas/styles'

export interface PreferenceFieldsProps {
  pageTheme?: string
  scope: CanvasPreferencesValue
  optionGroups?: CanvasOptionGroup[]
  optionValues?: CanvasOptionValues
  onOptionChange?: (key: string, value: CanvasOptionValue) => void
}

const savedNote = (isAppliedToAll: boolean) =>
  isAppliedToAll
    ? 'Saved in this browser and used by every example.'
    : 'Saved in this browser for this example only.'

export const PreferenceFields: React.FC<PreferenceFieldsProps> = ({
  pageTheme,
  scope,
  optionGroups = [],
  optionValues = {},
  onOptionChange,
}) => {
  const { preferences, update, isAppliedToAll, setAppliedToAll, reset } = scope
  const activeTheme =
    preferences.theme ?? (pageTheme === 'dark' ? 'dark' : 'light')
  return (
    <div className="flex flex-col gap-space-md">
      <Switch
        label="Apply to all components"
        checked={isAppliedToAll}
        onChange={setAppliedToAll}
      />
      <div className={preferenceSection}>
        <PreferenceGroup
          title="Color theme"
          options={THEME_OPTIONS}
          value={activeTheme}
          onChange={theme => update({ theme })}
        />
        <PreferenceGroup
          title="Background"
          options={BACKGROUND_OPTIONS}
          value={preferences.background}
          onChange={background => update({ background })}
          renderIcon={background => (
            <BackgroundSwatch background={background} />
          )}
        />
        <PreferenceGroup
          title="Padding"
          options={PADDING_OPTIONS}
          value={preferences.padding}
          onChange={padding => update({ padding })}
        />
        <PreferenceGroup
          title="Direction"
          options={DIRECTION_OPTIONS}
          value={preferences.direction}
          onChange={direction => update({ direction })}
        />
        <Switch
          label="Outline elements"
          checked={preferences.outlines}
          onChange={outlines => update({ outlines })}
        />
      </div>
      {optionGroups.length > 0 && onOptionChange && (
        <StoryOptionGroups
          groups={optionGroups}
          values={optionValues}
          onChange={onOptionChange}
        />
      )}
      <div className="flex items-center justify-between gap-space-sm border-t border-ds-default pt-space-md">
        <p className="text-ds-body-sm text-ds-subtle">
          {savedNote(isAppliedToAll)}
        </p>
        <Button type="button" variant="ghost" size="sm" onClick={reset}>
          Reset
        </Button>
      </div>
    </div>
  )
}
