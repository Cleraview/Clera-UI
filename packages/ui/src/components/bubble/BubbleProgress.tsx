'use client'

import { Skeleton } from '@/components/skeleton'
import { styles } from './styles'

export type BubbleProgressVariant = 'bar' | 'border' | 'skeleton'

const clamp = (value: number) => Math.min(Math.max(value, 0), 100)

export const progressAria = (progress: number | null, label: string) => ({
  role: 'progressbar' as const,
  'aria-label': label,
  'aria-valuemin': 0,
  'aria-valuemax': 100,
  'aria-valuenow': progress === null ? undefined : Math.round(clamp(progress)),
})

export const BubbleProgressBar = ({
  progress,
  label,
}: {
  progress: number | null
  label: string
}) => (
  <div
    {...progressAria(progress, label)}
    data-testid="bubble-progress"
    className={styles.progressTrack}
  >
    <div
      className={styles.progressFill({ indeterminate: progress === null })}
      style={progress === null ? undefined : { width: `${clamp(progress)}%` }}
    />
  </div>
)

export const BubbleProgressSkeleton = ({
  progress,
  label,
}: {
  progress: number | null
  label: string
}) => (
  <div
    {...progressAria(progress, label)}
    data-testid="bubble-progress"
    className={styles.progressSkeleton}
  >
    <Skeleton className="absolute inset-0 rounded-[inherit]" />
    {progress !== null && (
      <span aria-hidden="true" className={styles.progressValue}>
        {Math.round(clamp(progress))}%
      </span>
    )}
  </div>
)
