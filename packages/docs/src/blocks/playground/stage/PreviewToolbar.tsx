import React from 'react'
import {
  FiCrosshair,
  FiMinus,
  FiMoon,
  FiPlus,
  FiRefreshCw,
  FiSun,
} from 'react-icons/fi'
import { MdOutlineFitScreen } from 'react-icons/md'
import {
  RiContrastLine,
  RiDeviceLine,
  RiLayoutBottomLine,
  RiLayoutTopLine,
  RiPaintFill,
  RiRulerLine,
  RiShapeLine,
  RiTextDirectionR,
} from 'react-icons/ri'
import { Toolbar } from '@ui/components/toolbar'
import {
  FILL_VIEWPORT,
  RESPONSIVE_VIEWPORT,
} from '@/blocks/playground/_utils/devicePresets'
import {
  PREVIEW_BACKGROUNDS,
  THEMES,
  type PreviewTheme,
} from '@/blocks/playground/_utils/playgroundOptions'
import {
  DEFAULT_ZOOM,
  ZOOM_LIMITS,
  nextZoomStep,
  previousZoomStep,
} from '@/blocks/playground/_utils/zoomLevel'
import type { CanvasBackground } from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import type { PreviewSettings } from '@/blocks/playground/types'

export interface PreviewToolbarProps {
  settings: PreviewSettings
  onChange: (changes: Partial<PreviewSettings>) => void
  activeTheme: PreviewTheme
  isDark: boolean
  onReload: () => void
  onFit?: () => void
}

const themeIcon = (activeTheme: PreviewTheme, isDark: boolean) => {
  if (activeTheme === 'system') return <RiContrastLine />
  return isDark ? <FiMoon /> : <FiSun />
}

export const PreviewToolbar: React.FC<PreviewToolbarProps> = ({
  settings,
  onChange,
  activeTheme,
  isDark,
  onReload,
  onFit,
}) => {
  const { zoom } = settings
  const zoomPercent = Math.round(zoom * 100)
  const isDeviceMode = settings.viewport !== FILL_VIEWPORT
  const isAtTop = settings.toolbarSpot === 'top-end'
  const themeItems = [
    { type: 'label' as const, label: 'Preview theme' },
    ...THEMES.map(item => ({
      type: 'radio' as const,
      label: item.label,
      value: item.value,
      checked: activeTheme === item.value,
    })),
  ]
  const backgroundItems = [
    { type: 'label' as const, label: 'Background' },
    ...PREVIEW_BACKGROUNDS.map(item => ({
      type: 'radio' as const,
      label: item.label,
      value: item.value,
      checked: settings.background === item.value,
    })),
  ]

  return (
    <Toolbar
      aria-label="Preview tools"
      placement={settings.toolbarSpot}
      radius="full"
      size="sm"
    >
      <Toolbar.Toggle
        icon={<RiDeviceLine />}
        label="Device mode"
        pressed={isDeviceMode}
        onPressedChange={isPressed =>
          onChange({
            viewport: isPressed ? RESPONSIVE_VIEWPORT : FILL_VIEWPORT,
          })
        }
      />
      <Toolbar.Separator />
      <Toolbar.Button
        icon={<FiMinus />}
        label="Zoom out"
        disabled={zoom <= ZOOM_LIMITS.min}
        onClick={() => onChange({ zoom: previousZoomStep(zoom) })}
      />
      <Toolbar.Button
        label="Reset zoom"
        aria-label={`${zoomPercent}% zoom, reset to 100%`}
        className="min-w-12 tabular-nums"
        onClick={() => onChange({ zoom: DEFAULT_ZOOM })}
      >
        {zoomPercent}%
      </Toolbar.Button>
      <Toolbar.Button
        icon={<FiPlus />}
        label="Zoom in"
        disabled={zoom >= ZOOM_LIMITS.max}
        onClick={() => onChange({ zoom: nextZoomStep(zoom) })}
      />
      {onFit && (
        <Toolbar.Button
          icon={<MdOutlineFitScreen />}
          label="Zoom to fit"
          onClick={onFit}
        />
      )}
      <Toolbar.Separator />
      <Toolbar.Menu
        icon={themeIcon(activeTheme, isDark)}
        label="Preview theme"
        items={themeItems}
        onSelect={theme => onChange({ theme: theme as PreviewTheme })}
      />
      <Toolbar.Menu
        icon={<RiPaintFill />}
        label="Background"
        items={backgroundItems}
        onSelect={background =>
          onChange({ background: background as CanvasBackground })
        }
      />
      <Toolbar.Toggle
        icon={<RiTextDirectionR />}
        label="Right to left"
        pressed={settings.direction === 'rtl'}
        onPressedChange={isRtl =>
          onChange({ direction: isRtl ? 'rtl' : 'ltr' })
        }
      />
      <Toolbar.Toggle
        icon={<RiShapeLine />}
        label="Outline elements"
        pressed={settings.outlines}
        onPressedChange={outlines => onChange({ outlines })}
      />
      <Toolbar.Separator />
      <Toolbar.Toggle
        icon={<FiCrosshair />}
        label="Measure"
        shortcut="M"
        pressed={settings.isMeasuring}
        onPressedChange={isMeasuring => onChange({ isMeasuring })}
      />
      <Toolbar.Toggle
        icon={<RiRulerLine />}
        label="Rulers in pixels"
        shortcut="R"
        pressed={settings.showRulers}
        onPressedChange={showRulers => onChange({ showRulers })}
      />
      <Toolbar.Separator />
      <Toolbar.Button
        icon={<FiRefreshCw />}
        label="Reload"
        onClick={onReload}
      />
      <Toolbar.Button
        icon={isAtTop ? <RiLayoutBottomLine /> : <RiLayoutTopLine />}
        label={isAtTop ? 'Move toolbar to bottom' : 'Move toolbar to top'}
        onClick={() =>
          onChange({ toolbarSpot: isAtTop ? 'bottom-center' : 'top-end' })
        }
      />
    </Toolbar>
  )
}
