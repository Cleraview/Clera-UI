import { cn } from '@/utils/tailwind/tailwind'
import { styles } from './styles'

interface ProgressRingProps {
  value: number
  circle?: boolean
  radius: number
  className?: string
}

export const ProgressRing = ({
  value,
  circle = false,
  radius,
  className,
}: ProgressRingProps) => (
  <svg
    className={cn(styles.ring, circle && '-rotate-90', className)}
    data-testid="attachment-ring"
    aria-hidden="true"
  >
    {circle ? (
      <>
        <circle
          cx="50%"
          cy="50%"
          r="50%"
          pathLength={100}
          className={styles.ringTrack}
        />
        <circle
          cx="50%"
          cy="50%"
          r="50%"
          pathLength={100}
          className={styles.ringValue}
          strokeDasharray={`${value} 100`}
        />
      </>
    ) : (
      <>
        <rect
          width="100%"
          height="100%"
          rx={radius}
          pathLength={100}
          className={styles.ringTrack}
        />
        <rect
          width="100%"
          height="100%"
          rx={radius}
          pathLength={100}
          className={styles.ringValue}
          strokeDasharray={`${value} 100`}
        />
      </>
    )}
  </svg>
)
