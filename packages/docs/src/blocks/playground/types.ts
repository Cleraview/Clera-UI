import type React from 'react'
import type { Story } from '@storybook/addon-docs/blocks'
import type {
  PlaygroundActionCode,
  PlaygroundArgType,
  PlaygroundCodeConfig,
} from '@/utils/playground/playground'
import type { PlaygroundFieldsConfig } from '@/utils/playground/playgroundFields'
import type { CanvasBackground } from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import type {
  PreviewTheme,
  PreviewToolbarSpot,
} from '@/blocks/playground/_utils/playgroundOptions'

export type PlaygroundStoryExport = React.ComponentProps<typeof Story>['of']

export type PlaygroundArgs = Record<string, unknown>

export interface PlaygroundActionApi {
  args: PlaygroundArgs
  payload: unknown[]
  value: unknown
  updateArgs: (updated: PlaygroundArgs) => void
  reload: () => void
  restore: (label: string) => void
}

export interface PlaygroundActionConfig {
  run?: (api: PlaygroundActionApi) => void
  code?: PlaygroundActionCode
}

export interface PlaygroundParameters {
  code?: PlaygroundCodeConfig
  actions?: Record<string, PlaygroundActionConfig>
  fields?: Record<string, PlaygroundFieldsConfig>
}

export interface PlaygroundActionEntry {
  id: string
  name: string
  time: Date
  summary: string
}

export type PlaygroundArgTypes = Record<string, PlaygroundArgType>

export type PreviewDirection = 'ltr' | 'rtl'

export interface PreviewSettings {
  viewport: string
  responsiveSize: { width: number; height: number }
  isLandscape: boolean
  showDeviceFrame: boolean
  zoom: number
  theme: PreviewTheme | null
  background: CanvasBackground
  direction: PreviewDirection
  outlines: boolean
  isMeasuring: boolean
  showRulers: boolean
  toolbarSpot: PreviewToolbarSpot
}
