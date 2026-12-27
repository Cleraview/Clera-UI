import React from 'react'
import { MdOutlineScreenRotation } from 'react-icons/md'
import { RiSmartphoneLine } from 'react-icons/ri'
import { Button } from '@ui/components/button'
import { Select } from '@ui/components/form'
import { Tooltip } from '@ui/components/tooltip'
import type { PreviewSettings } from '@/blocks/playground/types'
import {
  DEVICE_PRESETS,
  RESPONSIVE_VIEWPORT,
} from '@/blocks/playground/_utils/devicePresets'
import type { SizedViewport } from '@/blocks/playground/_utils/viewportSize'
import { ViewportSizeInput } from '@/blocks/playground/ViewportSizeInput'

export interface ViewportBarProps {
  viewport: SizedViewport
  settings: PreviewSettings
  onChange: (changes: Partial<PreviewSettings>) => void
}

const DEVICE_OPTIONS = [
  { value: RESPONSIVE_VIEWPORT, label: 'Responsive' },
  ...DEVICE_PRESETS.map(device => ({
    value: device.id,
    label: `${device.label} (${device.width} × ${device.height})`,
  })),
]

export const ViewportBar: React.FC<ViewportBarProps> = ({
  viewport,
  settings,
  onChange,
}) => {
  const hasFrame = viewport.frame !== 'none'

  const resize = (changes: Partial<{ width: number; height: number }>) =>
    onChange({
      viewport: RESPONSIVE_VIEWPORT,
      isLandscape: false,
      responsiveSize: {
        width: changes.width ?? viewport.width,
        height: changes.height ?? viewport.height,
      },
    })

  const rotate = () => {
    if (viewport.device) {
      onChange({ isLandscape: !settings.isLandscape })
      return
    }
    resize({ width: viewport.height, height: viewport.width })
  }

  return (
    <div
      role="group"
      aria-label="Viewport size"
      className="mx-auto mb-space-sm flex w-fit max-w-full flex-wrap items-center justify-center gap-space-xs rounded-full border border-ds-default bg-ds-elevation-surface px-space-sm py-space-xs"
    >
      <div className="w-56">
        <Select
          label=""
          aria-label="Device"
          inputSize="sm"
          rounded="full"
          fullWidth
          options={DEVICE_OPTIONS}
          value={viewport.device?.id ?? RESPONSIVE_VIEWPORT}
          onChange={value => onChange({ viewport: value, isLandscape: false })}
        />
      </div>
      <ViewportSizeInput
        label="Viewport width in pixels"
        value={viewport.width}
        onCommit={width => resize({ width })}
      />
      <span aria-hidden="true" className="text-label-sm text-ds-subtle">
        ×
      </span>
      <ViewportSizeInput
        label="Viewport height in pixels"
        value={viewport.height}
        onCommit={height => resize({ height })}
      />
      <Tooltip content="Rotate" side="top">
        <Button
          type="button"
          size="sm"
          variant="ghost"
          rounded="full"
          icon={<MdOutlineScreenRotation />}
          aria-label="Rotate viewport"
          onClick={rotate}
        />
      </Tooltip>
      {hasFrame && (
        <Tooltip content="Device frame" side="top">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            rounded="full"
            icon={<RiSmartphoneLine />}
            aria-label="Show device frame"
            aria-pressed={settings.showDeviceFrame}
            className="aria-pressed:bg-ds-selected aria-pressed:text-ds-selected"
            onClick={() =>
              onChange({ showDeviceFrame: !settings.showDeviceFrame })
            }
          />
        </Tooltip>
      )}
    </div>
  )
}
