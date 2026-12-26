'use client'

import React from 'react'
import { Switch } from '@ui/components/form/switch'
import { useCanvasPreferences } from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import { BackgroundSwatch } from '@/blocks/canvas/BackgroundSwatch'
import { PreferenceGroup } from '@/blocks/canvas/PreferenceGroup'
import {
  BACKGROUND_OPTIONS,
  DIRECTION_OPTIONS,
  PADDING_OPTIONS,
  THEME_OPTIONS,
} from '@/blocks/canvas/_utils/canvasOptions'

export const PreferenceFields: React.FC<{ pageTheme?: string }> = ({
  pageTheme,
}) => {
  const { preferences, update } = useCanvasPreferences()
  const activeTheme =
    preferences.theme ?? (pageTheme === 'dark' ? 'dark' : 'light')
  return (
    <div className="flex flex-col gap-space-md">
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
        renderIcon={background => <BackgroundSwatch background={background} />}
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
      <div className="border-t border-ds-default pt-space-md">
        <Switch
          label="Outline elements"
          checked={preferences.outlines}
          onChange={outlines => update({ outlines })}
        />
      </div>
      <p className="text-body-sm text-ds-subtle">
        Applies to every example on this page until you reload.
      </p>
    </div>
  )
}
