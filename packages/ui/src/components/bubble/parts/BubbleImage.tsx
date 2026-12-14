'use client'

import { forwardRef } from 'react'
import { FiMaximize2 } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import { partStyles as styles } from './styles'

export interface BubbleImageItem {
  src: string
  alt: string
}

export interface BubbleImageIcons {
  view?: React.ReactNode
}

export interface BubbleImageProps extends React.HTMLAttributes<HTMLDivElement> {
  images: BubbleImageItem[]
  caption?: React.ReactNode
  max?: number
  moreLabel?: (count: number) => string
  onImageClick?: (index: number) => void
  icons?: BubbleImageIcons
}

const defaultMoreLabel = (count: number) =>
  `${count} more ${count === 1 ? 'photo' : 'photos'}`

export const BubbleImage = forwardRef<HTMLDivElement, BubbleImageProps>(
  (
    {
      images,
      caption,
      max = 4,
      moreLabel = defaultMoreLabel,
      onImageClick,
      icons,
      className,
      ...props
    },
    ref
  ) => {
    const limit = Math.min(Math.max(max, 1), 4)
    const visible = images.slice(0, limit)
    const hiddenCount = images.length - visible.length
    const count = Math.min(visible.length, 4) as 1 | 2 | 3 | 4

    return (
      <div
        ref={ref}
        data-bubble-media=""
        className={cn(
          styles.media({ captioned: caption !== undefined }),
          className
        )}
        {...props}
      >
        <div className={cn(styles.mediaFrame, styles.imageGrid({ count }))}>
          {visible.map((image, index) => {
            const isLast = index === visible.length - 1
            const more = isLast && hiddenCount > 0
            const label = more
              ? `${image.alt}, ${moreLabel(hiddenCount)}`
              : image.alt
            const interactive = Boolean(onImageClick)
            const tileClass = styles.imageTile({ count, interactive })
            const inner = (
              <>
                <img
                  src={image.src}
                  alt={onImageClick ? '' : image.alt}
                  className={styles.image({ interactive })}
                />
                {interactive && !more && (
                  <span
                    aria-hidden="true"
                    data-testid="bubble-image-hover"
                    className={styles.imageHover}
                  >
                    <span className={styles.imageHoverIcon}>
                      {icons?.view ?? <FiMaximize2 />}
                    </span>
                  </span>
                )}
                {more && (
                  <span
                    aria-hidden="true"
                    className={styles.more({ interactive })}
                  >
                    +{hiddenCount}
                  </span>
                )}
              </>
            )
            return onImageClick ? (
              <button
                key={`${image.src}-${index}`}
                type="button"
                aria-label={label}
                className={tileClass}
                onClick={() => onImageClick(index)}
              >
                {inner}
              </button>
            ) : (
              <span key={`${image.src}-${index}`} className={tileClass}>
                {inner}
                {more && (
                  <span className="sr-only">{moreLabel(hiddenCount)}</span>
                )}
              </span>
            )
          })}
        </div>
        {caption !== undefined && (
          <div className={styles.caption}>{caption}</div>
        )}
      </div>
    )
  }
)

BubbleImage.displayName = 'BubbleImage'
