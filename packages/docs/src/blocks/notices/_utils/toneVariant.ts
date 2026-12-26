import type { ElementVariant } from '@ui/components/_core/element-config'
import type { NoticeTone, NoticeVariant } from '@/utils/notices/notices'

const SOLID: Record<NoticeTone, ElementVariant> = {
  primary: 'primary',
  info: 'info',
  success: 'success',
  warning: 'warning',
  light: 'light',
  destructive: 'destructive',
}

const OUTLINE: Record<NoticeTone, ElementVariant> = {
  primary: 'outlinePrimary',
  info: 'outlineInfo',
  success: 'outlineSuccess',
  warning: 'outlineWarning',
  light: 'outlineLight',
  destructive: 'outlineDestructive',
}

export const toneVariant = (tone: NoticeTone, variant: NoticeVariant) =>
  variant === 'solid' ? SOLID[tone] : OUTLINE[tone]
