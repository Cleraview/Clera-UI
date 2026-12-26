import React from 'react'
import * as chat from './chat'
import * as content from './content'
import * as feedback from './feedback'
import * as forms from './forms'
import * as layout from './layout'
import * as navigation from './navigation'
import * as overlays from './overlays'
import { SkeletonPreview } from './Skeleton'

const SUFFIX = 'Preview'

const modules: Record<string, React.FC>[] = [
  chat,
  content,
  feedback,
  forms,
  layout,
  navigation,
  overlays,
  { SkeletonPreview },
]

const keyOf = (name: string) => name.replace(/[^a-z0-9]/gi, '').toLowerCase()

const registry = new Map(
  modules.flatMap(module =>
    Object.entries(module).map(([exportName, preview]) => [
      keyOf(exportName.slice(0, -SUFFIX.length)),
      preview,
    ])
  )
)

export const renderPreview = (name: string) =>
  React.createElement(registry.get(keyOf(name)) ?? SkeletonPreview)

export const hasPreview = (name: string) => registry.has(keyOf(name))
