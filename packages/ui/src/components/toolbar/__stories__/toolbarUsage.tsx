'use client'

import { useState } from 'react'
import {
  FiBold,
  FiCopy,
  FiDownload,
  FiEdit2,
  FiGrid,
  FiItalic,
  FiLink,
  FiMaximize,
  FiMinus,
  FiPlus,
  FiPrinter,
  FiShare2,
  FiTrash2,
  FiUnderline,
} from 'react-icons/fi'
import { Toolbar } from '@/components/toolbar'

export function CanvasControlsScene() {
  const [zoom, setZoom] = useState(100)
  return (
    <div className="relative mx-auto h-56 w-full max-w-md overflow-hidden rounded-md border border-ds-default bg-ds-elevation-surface-sunken">
      <div
        className="absolute top-1/2 left-1/2 h-24 w-40 -translate-x-1/2 -translate-y-1/2 rounded-md border border-ds-default bg-ds-elevation-surface"
        style={{ scale: zoom / 100 }}
      />
      <Toolbar
        aria-label="Canvas"
        placement="bottom-center"
        radius="full"
        size="sm"
      >
        <Toolbar.Button
          icon={<FiMinus />}
          label="Zoom out"
          disabled={zoom <= 50}
          onClick={() => setZoom(current => current - 25)}
        />
        <Toolbar.Button
          label="Reset zoom"
          className="min-w-12 tabular-nums"
          onClick={() => setZoom(100)}
        >
          {zoom}%
        </Toolbar.Button>
        <Toolbar.Button
          icon={<FiPlus />}
          label="Zoom in"
          disabled={zoom >= 150}
          onClick={() => setZoom(current => current + 25)}
        />
        <Toolbar.Separator />
        <Toolbar.Toggle icon={<FiGrid />} label="Grid" />
        <Toolbar.Button icon={<FiMaximize />} label="Fullscreen" />
      </Toolbar>
    </div>
  )
}

export function EditorHeaderScene() {
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-md border border-ds-default">
      <div className="flex items-center justify-between gap-space-sm border-b border-ds-default px-space-sm py-space-xs">
        <span className="text-ds-label-md font-semibold text-ds-default">
          Release notes
        </span>
        <Toolbar aria-label="Formatting" variant="plain" size="sm">
          <Toolbar.ToggleGroup type="multiple" aria-label="Text style">
            <Toolbar.ToggleItem value="bold" icon={<FiBold />} label="Bold" />
            <Toolbar.ToggleItem
              value="italic"
              icon={<FiItalic />}
              label="Italic"
            />
            <Toolbar.ToggleItem
              value="underline"
              icon={<FiUnderline />}
              label="Underline"
            />
          </Toolbar.ToggleGroup>
          <Toolbar.Separator />
          <Toolbar.Button icon={<FiLink />} label="Add link" />
        </Toolbar>
      </div>
      <p className="p-space-sm text-ds-body-md text-ds-default">
        Charts now follow the page theme without a reload.
      </p>
    </div>
  )
}

export function GroupedToolsPreview() {
  return (
    <Toolbar aria-label="File" variant="outline">
      <Toolbar.Button icon={<FiEdit2 />} label="Rename" />
      <Toolbar.Button icon={<FiCopy />} label="Duplicate" />
      <Toolbar.Separator />
      <Toolbar.Button icon={<FiShare2 />} label="Share" />
      <Toolbar.Button icon={<FiDownload />} label="Download" />
      <Toolbar.Separator />
      <Toolbar.Button icon={<FiTrash2 />} label="Delete" />
    </Toolbar>
  )
}

export function UngroupedToolsPreview() {
  return (
    <Toolbar aria-label="File" variant="outline">
      <Toolbar.Button icon={<FiTrash2 />} label="Delete" />
      <Toolbar.Button icon={<FiShare2 />} label="Share" />
      <Toolbar.Button icon={<FiEdit2 />} label="Rename" />
      <Toolbar.Button icon={<FiPrinter />} label="Print" />
      <Toolbar.Button icon={<FiCopy />} label="Duplicate" />
      <Toolbar.Button icon={<FiDownload />} label="Download" />
    </Toolbar>
  )
}
