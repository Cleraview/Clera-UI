import type { CalloutVariant } from '@ui/components/callout'
import type { NoticeTone, NoticeVariant } from '@/utils/notices/notices'

const OUTLINE_VARIANTS: Record<NoticeTone, CalloutVariant> = {
  primary: 'outlinePrimary',
  info: 'outlineInfo',
  success: 'outlineSuccess',
  warning: 'outlineWarning',
  light: 'outlineLight',
  destructive: 'outlineDestructive',
}

export const calloutVariant = (
  tone: NoticeTone,
  variant: NoticeVariant
): CalloutVariant => (variant === 'outline' ? OUTLINE_VARIANTS[tone] : tone)
