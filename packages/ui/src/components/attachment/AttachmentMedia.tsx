'use client'

import { cn } from '@/utils/tailwind/tailwind'
import { useAttachmentGroup } from './groupContext'
import { BorderTrace, CircleTrace } from '@/components/progress/traces'
import { styles } from './styles'

export type AttachmentShape = 'rounded' | 'circle'
export type AttachmentRounded = 'none' | 'sm' | 'md' | 'lg'
export type AttachmentSize = 'sm' | 'md' | 'lg'
export type AttachmentCardOrientation = 'vertical' | 'horizontal'

export const RADIUS_PX: Record<AttachmentRounded, number> = {
  none: 0,
  sm: 4,
  md: 6,
  lg: 8,
}

interface AttachmentMediaProps {
  shape: AttachmentShape
  rounded: AttachmentRounded
  layout: 'row' | 'card'
  size: AttachmentSize
  orientation: AttachmentCardOrientation
  error: boolean
  uploading: boolean
  ringValue: number | null
  previewUrl?: string
  icon: React.ReactNode
  children?: React.ReactNode
}

export const AttachmentMedia = ({
  shape,
  rounded,
  layout,
  size,
  orientation,
  error,
  uploading,
  ringValue,
  previewUrl,
  icon,
  children,
}: AttachmentMediaProps) => {
  const { fluid } = useAttachmentGroup()
  const circle = shape === 'circle' && layout === 'row'
  const radius = circle ? 'full' : rounded

  return (
    <div
      className={styles.media({
        layout,
        orientation,
        size,
        radius,
        error,
        fluid,
      })}
      data-testid="attachment-media"
    >
      <div
        className={styles.mediaInner({ layout, orientation, radius, fluid })}
        aria-hidden="true"
      >
        {previewUrl ? (
          <img
            src={previewUrl}
            alt=""
            decoding="async"
            draggable={false}
            className={cn(styles.preview, uploading && styles.previewBusy)}
          />
        ) : (
          !uploading && icon
        )}
        {uploading && (
          <span className={styles.spinnerWrap} data-testid="attachment-spinner">
            <span
              className={styles.spinner({ layout, orientation, size, fluid })}
            />
          </span>
        )}
      </div>

      {layout === 'row' &&
        ringValue !== null &&
        (circle ? (
          <CircleTrace
            percent={ringValue}
            thickness={2}
            className={styles.ring}
            testId="attachment-ring"
          />
        ) : (
          <BorderTrace
            percent={ringValue}
            thickness={2}
            radius={RADIUS_PX[rounded]}
            className={styles.ring}
            testId="attachment-ring"
          />
        ))}

      {children}
    </div>
  )
}
