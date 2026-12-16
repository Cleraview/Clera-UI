import { readCssColor } from './css'

export interface ThemeColors {
  text: string
  subtle: string
  border: string
  surface: string
  sunken: string
  neutral: string
  inverse: string
  tooltip: string
}

export function readThemeColors(): ThemeColors {
  return {
    text: readCssColor('--text-color-ds-default', 'rgb(23, 23, 23)'),
    subtle: readCssColor('--text-color-ds-subtle', 'rgb(82, 82, 82)'),
    border: readCssColor('--border-color-ds-default', 'rgb(229, 229, 229)'),
    surface: readCssColor(
      '--background-color-ds-elevation-surface-raised',
      'rgb(255, 255, 255)'
    ),
    sunken: readCssColor(
      '--background-color-ds-elevation-surface-sunken',
      'rgb(245, 245, 245)'
    ),
    neutral: readCssColor(
      '--background-color-ds-neutral',
      'rgb(245, 245, 245)'
    ),
    inverse: readCssColor('--text-color-ds-inverse', 'rgb(250, 250, 250)'),
    tooltip: readCssColor(
      '--background-color-ds-neutral-bold',
      'rgb(41, 42, 46)'
    ),
  }
}

export function buildEmptyOption(message: string, theme: ThemeColors) {
  return {
    title: {
      text: message,
      left: 'center' as const,
      top: 'middle' as const,
      textStyle: {
        color: theme.subtle,
        fontSize: 13,
        fontWeight: 'normal' as const,
      },
    },
  }
}
