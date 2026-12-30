import React, { useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { RiRefreshLine } from 'react-icons/ri'
import { DocsContext, useOf } from '@storybook/addon-docs/blocks'
import { Button } from '@ui/components/button'
import { Tooltip } from '@ui/components/tooltip'
import { useTheme } from '@ui/theme'
import { cn } from '@ui/utils/tailwind'
import { useCanvasPreferences } from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import type { CanvasOptionValue } from '@/utils/canvas-preferences/types'
import { CanvasPreferences } from '@/blocks/canvas/CanvasPreferences'
import { CanvasShell } from '@/blocks/canvas/CanvasShell'
import { CANVAS_BACKGROUNDS } from '@/blocks/canvas/_utils/canvasBackground'
import { scopedCanvasTheme } from '@/blocks/canvas/_utils/scopedCanvasTheme'
import {
  readCanvasOptionGroups,
  resolveOptionArgs,
  resolveOptionDefaults,
  resolveOptionValues,
  type CanvasStoryArgs,
} from '@/blocks/canvas/_utils/storyOptions'
import {
  useStoryOptionArgs,
  type StoryArgsChannel,
} from '@/blocks/canvas/_hooks/useStoryOptionArgs'
import {
  canvasOutlines,
  canvasPadding,
  canvasPreview,
  reloadSpin,
} from '@/blocks/canvas/styles'

interface StoryCanvasProps {
  of: unknown
  story: ReactNode
  source?: ReactNode
}

interface ResolvedCanvasStory {
  id: string
  initialArgs?: CanvasStoryArgs
  parameters?: Record<string, unknown>
}

export const StoryCanvas: React.FC<StoryCanvasProps> = ({
  of,
  story,
  source,
}) => {
  const { theme } = useTheme()
  const { channel } = useContext(DocsContext) as unknown as {
    channel?: StoryArgsChannel
  }
  const resolved = useOf(of as never, ['story']).story as ResolvedCanvasStory
  const scope = useCanvasPreferences(resolved.id)
  const { preferences, storedOptions, updateOptions } = scope
  const [reloadCount, setReloadCount] = useState(0)

  const optionGroups = useMemo(
    () => readCanvasOptionGroups(resolved.parameters),
    [resolved.parameters]
  )
  const optionDefaults = useMemo(
    () => resolveOptionDefaults(optionGroups, resolved.initialArgs ?? {}),
    [optionGroups, resolved.initialArgs]
  )
  const optionValues = useMemo(
    () => resolveOptionValues(optionGroups, optionDefaults, storedOptions),
    [optionGroups, optionDefaults, storedOptions]
  )

  useStoryOptionArgs({
    storyId: resolved.id,
    channel,
    args: resolveOptionArgs(optionGroups, optionValues, optionDefaults),
    signature: JSON.stringify(optionValues),
  })

  const changeOption = useCallback(
    (key: string, value: CanvasOptionValue) =>
      updateOptions({ [key]: value }, optionDefaults),
    [updateOptions, optionDefaults]
  )

  const preview = (
    <div
      data-theme={scopedCanvasTheme(preferences.theme)}
      data-canvas-preview=""
      dir={preferences.direction}
      style={CANVAS_BACKGROUNDS[preferences.background]}
      className={cn(canvasPreview, canvasPadding[preferences.padding])}
    >
      <div
        key={reloadCount}
        className={cn('w-full', preferences.outlines && canvasOutlines)}
      >
        {story}
      </div>
    </div>
  )

  const toolbarStart = (
    <div className="flex items-center gap-space-2xs">
      <CanvasPreferences
        pageTheme={theme}
        scope={scope}
        optionGroups={optionGroups}
        optionValues={optionValues}
        onOptionChange={changeOption}
      />
      <Tooltip content="Reload example" side="top">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          icon={
            <RiRefreshLine
              key={reloadCount}
              aria-hidden
              className={cn(reloadCount > 0 && reloadSpin)}
            />
          }
          aria-label="Reload example"
          className="hover:bg-ds-neutral-hovered"
          onClick={() => setReloadCount(count => count + 1)}
        />
      </Tooltip>
    </div>
  )

  return (
    <CanvasShell
      preview={preview}
      toolbarStart={toolbarStart}
      source={source}
    />
  )
}
