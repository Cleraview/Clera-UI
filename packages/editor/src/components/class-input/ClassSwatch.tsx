import {
  MdAlternateEmail,
  MdBlurOn,
  MdBorderStyle,
  MdOutlineKey,
  MdOutlineAnimation,
  MdOutlineDashboard,
  MdOutlineStraighten,
  MdSpaceBar,
  MdTextFields,
} from 'react-icons/md'
import { isTextSwatch } from './_utils'
import type { IconType } from 'react-icons'
import type { ClassKind, ClassSuggestion } from './_utils/classes'
import { classInputStyles as styles } from './styles'

const KIND_ICONS: Record<Exclude<ClassKind, 'color'>, IconType> = {
  spacing: MdSpaceBar,
  sizing: MdOutlineStraighten,
  typography: MdTextFields,
  border: MdBorderStyle,
  effect: MdBlurOn,
  motion: MdOutlineAnimation,
  layout: MdOutlineDashboard,
  variant: MdAlternateEmail,
  key: MdOutlineKey,
}

interface ClassSwatchProps {
  suggestion: ClassSuggestion
}

export const ClassSwatch = ({ suggestion }: ClassSwatchProps) => {
  if (suggestion.kind === 'color' && suggestion.swatch) {
    if (isTextSwatch(suggestion.className))
      return (
        <span
          aria-hidden
          className={styles.textSwatch}
          style={{ color: suggestion.swatch }}
        >
          Aa
        </span>
      )
    return (
      <span
        aria-hidden
        className={styles.swatch}
        style={{ background: suggestion.swatch }}
      />
    )
  }
  const Icon =
    suggestion.kind === 'color'
      ? MdOutlineDashboard
      : KIND_ICONS[suggestion.kind]
  return (
    <span aria-hidden className={styles.kindIcon}>
      <Icon className="size-4" />
    </span>
  )
}
