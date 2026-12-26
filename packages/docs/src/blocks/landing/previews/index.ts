import React from 'react'
import * as charts from '@/blocks/landing/previews/charts'
import * as components from '@/blocks/landing/previews/components'
import * as foundations from '@/blocks/landing/previews/foundations'
import * as guides from '@/blocks/landing/previews/guides'
import { hookPreviews } from '@/blocks/landing/previews/hooks'
import { SkeletonPreview } from '@/blocks/landing/previews/_parts/Skeleton'

const SUFFIX = 'Preview'

const modules: Record<string, React.FC>[] = [
  charts,
  components,
  foundations,
  guides,
  hookPreviews,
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
