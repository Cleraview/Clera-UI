'use client'

import { forwardRef, useState } from 'react'
import { FiPlay } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import { partStyles as styles } from './styles'
import { formatDuration } from './utils'

export interface BubbleVideoIcons {
  play?: React.ReactNode
}

export interface BubbleVideoProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onPlay'
> {
  src?: string
  poster?: string
  caption?: React.ReactNode
  duration?: number
  icons?: BubbleVideoIcons
  label?: string
  playLabel?: string
  onPlay?: () => void
}

export const BubbleVideo = forwardRef<HTMLDivElement, BubbleVideoProps>(
  (
    {
      src,
      poster,
      caption,
      duration,
      icons,
      label = 'Video',
      playLabel = 'Play video',
      onPlay,
      className,
      ...props
    },
    ref
  ) => {
    const [playing, setPlaying] = useState(false)
    const play = () => {
      if (onPlay) onPlay()
      else if (src) setPlaying(true)
    }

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
        <div className={cn(styles.mediaFrame, styles.video)}>
          {playing && src ? (
            <video
              src={src}
              poster={poster}
              aria-label={label}
              controls
              autoPlay
              className="size-full object-cover"
            />
          ) : (
            <>
              {poster && (
                <img src={poster} alt="" className="size-full object-cover" />
              )}
              <button
                type="button"
                aria-label={
                  duration
                    ? `${playLabel}, ${formatDuration(duration)}`
                    : playLabel
                }
                className={styles.videoPlay}
                onClick={play}
              >
                <span aria-hidden="true" className={styles.videoPlayIcon}>
                  {icons?.play ?? <FiPlay />}
                </span>
              </button>
              {duration !== undefined && (
                <span aria-hidden="true" className={styles.videoDuration}>
                  {formatDuration(duration)}
                </span>
              )}
            </>
          )}
        </div>
        {caption !== undefined && (
          <div className={styles.caption}>{caption}</div>
        )}
      </div>
    )
  }
)

BubbleVideo.displayName = 'BubbleVideo'
