import React, { useCallback, useRef } from 'react'
import { Story } from '@storybook/addon-docs/blocks'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import { CANVAS_BACKGROUNDS } from '@/blocks/canvas/_utils/canvasBackground'
import { canvasOutlines } from '@/blocks/canvas/styles'
import { InspectOverlay } from '@/blocks/playground/InspectOverlay'
import { PreviewToolbar } from '@/blocks/playground/PreviewToolbar'
import { DeviceBezel } from '@/blocks/playground/DeviceBezel'
import { ResizeHandles } from '@/blocks/playground/ResizeHandles'
import { ViewportBar } from '@/blocks/playground/ViewportBar'
import { RESPONSIVE_VIEWPORT } from '@/blocks/playground/_utils/devicePresets'
import {
  resolveViewport,
  type ViewportSize,
} from '@/blocks/playground/_utils/viewportSize'
import { useInspector } from '@/blocks/playground/_hooks/useInspector'
import { useFitZoom } from '@/blocks/playground/_hooks/useFitZoom'
import { usePinchZoom } from '@/blocks/playground/_hooks/usePinchZoom'
import {
  INSPECT_ROOT_ATTRIBUTE,
  iframeSurface,
  inlineSurface,
} from '@/blocks/playground/_utils/inspectSurface'
import type {
  PlaygroundStoryExport,
  PreviewSettings,
} from '@/blocks/playground/types'
import type { PreviewTheme } from '@/blocks/playground/_utils/playgroundOptions'

export interface PlaygroundStageProps {
  of: PlaygroundStoryExport
  name: string
  frameRef: React.RefObject<HTMLDivElement | null>
  iframeRef: React.RefObject<HTMLIFrameElement | null>
  previewUrl: string | null
  frameReadyCount: number
  height: number
  fill: boolean
  isFullscreen: boolean
  settings: PreviewSettings
  onSettingsChange: (changes: Partial<PreviewSettings>) => void
  activeTheme: PreviewTheme
  isDark: boolean
  scopedTheme?: 'light' | 'dark'
  revision: number
  restoreLabel: string | null
  onReload: () => void
  changeCount: number
}

const centeredStory =
  '[&_.sb-story>div]:flex [&_.sb-story>div]:flex-col [&_.sb-story>div]:items-center [&_.sb-story>div]:justify-center'

const fitWidthStory =
  '[&_.sb-story>div>.w-full]:w-fit [&_.sb-story>div>.w-full]:max-w-full'

const storyLayout = (fill: boolean) =>
  fill ? centeredStory : `${centeredStory} ${fitWidthStory}`

const stageSize = (
  isFullscreen: boolean,
  isFramed: boolean,
  fill: boolean,
  height: number
) => {
  if (isFullscreen) return undefined
  if (isFramed || !fill) return { height }
  return { minHeight: height }
}

export const PlaygroundStage: React.FC<PlaygroundStageProps> = ({
  of,
  name,
  frameRef,
  iframeRef,
  previewUrl,
  frameReadyCount,
  height,
  fill,
  isFullscreen,
  settings,
  onSettingsChange,
  activeTheme,
  isDark,
  scopedTheme,
  revision,
  restoreLabel,
  onReload,
  changeCount,
}) => {
  const isFramed = previewUrl !== null
  const viewport = resolveViewport(settings)
  const isSized = viewport !== null
  const frameKind =
    viewport && settings.showDeviceFrame ? viewport.frame : 'none'
  const hasBezel = frameKind !== 'none'
  const resizeTo = useCallback(
    (size: ViewportSize) =>
      onSettingsChange({
        viewport: RESPONSIVE_VIEWPORT,
        isLandscape: false,
        responsiveSize: size,
      }),
    [onSettingsChange]
  )
  const isToolbarAtTop = settings.toolbarSpot === 'top-end'
  const zoom = settings.zoom
  const captureRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const zoomRef = useRef<HTMLDivElement>(null)
  const autoFitKey = viewport?.device
    ? [viewport.device.id, viewport.isLandscape, frameKind].join(':')
    : null
  const setZoom = useCallback(
    (nextZoom: number) => onSettingsChange({ zoom: nextZoom }),
    [onSettingsChange]
  )
  const fitToScreen = useFitZoom({
    stageRef,
    contentRef: zoomRef,
    autoFitKey,
    zoom,
    onZoom: setZoom,
  })
  usePinchZoom({
    stageRef,
    iframeRef,
    frameReadyCount,
    zoom,
    onZoom: setZoom,
  })
  const getSurface = useCallback(() => {
    const frame = frameRef.current
    if (!frame) return null
    const iframe = iframeRef.current
    return isFramed && iframe
      ? iframeSurface(frame, iframe, zoom)
      : inlineSurface(frame, zoom)
  }, [frameRef, iframeRef, isFramed, zoom])
  const inspector = useInspector(frameRef, captureRef, {
    getSurface,
    isMeasuring: settings.isMeasuring,
    trigger: changeCount,
    surfaceKey: frameReadyCount,
  })
  const isInspecting = settings.isMeasuring || settings.showRulers
  const isCapturing = settings.isMeasuring || settings.outlines
  return (
    <div className={cn('relative', isFullscreen && 'min-h-0 flex-1')}>
      <div
        ref={stageRef}
        data-testid="playground-stage"
        className={cn(
          'overflow-auto bg-ds-elevation-surface-sunken px-space-md',
          isToolbarAtTop ? 'pt-16 pb-space-md' : 'pt-space-md pb-16',
          (isFullscreen || isFramed) && 'h-full'
        )}
        style={stageSize(isFullscreen, isFramed, fill, height)}
      >
        {viewport && (
          <ViewportBar
            viewport={viewport}
            settings={settings}
            onChange={onSettingsChange}
          />
        )}
        <div
          ref={zoomRef}
          data-testid="playground-zoom"
          className={cn(
            'relative mx-auto!',
            isSized ? 'w-fit' : 'w-full',
            isSized && 'mb-space-lg',
            !isSized && (isFullscreen || isFramed) && 'h-full'
          )}
          style={{ zoom }}
        >
          <DeviceBezel
            frame={frameKind}
            isLandscape={viewport?.isLandscape ?? false}
          >
            <div
              ref={frameRef}
              data-theme={isFramed ? undefined : scopedTheme}
              data-testid="playground-frame"
              dir={isFramed ? undefined : settings.direction}
              className={cn(
                'relative text-ds-default',
                isFramed
                  ? 'overflow-hidden'
                  : 'flex min-h-full items-center justify-center p-space-md',
                isFramed && !isSized && 'h-full',
                !isFramed && isSized && 'min-h-0 overflow-auto',
                !hasBezel &&
                  (isSized || isFramed) &&
                  'rounded-md ring-1 ring-(--border-color-ds-default)'
              )}
              style={{
                ...(isFramed ? {} : CANVAS_BACKGROUNDS[settings.background]),
                width: viewport?.width ?? '100%',
                height: viewport?.height,
              }}
            >
              {isFramed ? (
                <iframe
                  key={revision}
                  ref={iframeRef}
                  src={previewUrl}
                  title={`${name} preview`}
                  className="block h-full w-full border-0 bg-ds-elevation-surface"
                />
              ) : (
                <div
                  key={revision}
                  {...{ [INSPECT_ROOT_ATTRIBUTE]: '' }}
                  className={cn(
                    'w-full [&_.docs-story]:bg-transparent!',
                    storyLayout(fill),
                    settings.outlines && canvasOutlines
                  )}
                >
                  <Story of={of} />
                </div>
              )}
              {isCapturing && (
                <div
                  ref={captureRef}
                  aria-hidden="true"
                  data-testid="inspect-capture"
                  className={cn(
                    'absolute inset-0 z-[5]',
                    settings.isMeasuring && 'cursor-crosshair'
                  )}
                />
              )}
              {isInspecting && (
                <InspectOverlay
                  state={inspector}
                  zoom={zoom}
                  showRulers={settings.showRulers}
                />
              )}
              {restoreLabel && (
                <div className="absolute inset-0 z-[6] flex items-center justify-center">
                  <Button
                    type="button"
                    variant="outlinePrimary"
                    innerClassName="[&>*]:text-label-sm!"
                    onClick={onReload}
                  >
                    {restoreLabel}
                  </Button>
                </div>
              )}
            </div>
          </DeviceBezel>
          {viewport && !viewport.device && (
            <ResizeHandles size={viewport} zoom={zoom} onResize={resizeTo} />
          )}
        </div>
      </div>
      <PreviewToolbar
        settings={settings}
        onChange={onSettingsChange}
        activeTheme={activeTheme}
        isDark={isDark}
        onReload={onReload}
        onFit={isSized ? fitToScreen : undefined}
      />
    </div>
  )
}
