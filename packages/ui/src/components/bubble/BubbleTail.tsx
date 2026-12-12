import type { BubbleSide, BubbleVariant } from './Bubble'
import { styles } from './styles'

export const BubbleTail = ({
  side,
  variant,
}: {
  side: BubbleSide
  variant: BubbleVariant
}) => (
  <svg
    aria-hidden="true"
    data-testid="bubble-tail"
    viewBox={variant === 'outline' ? '0 0 10 14' : '0 0 9 14'}
    className={styles.tail({ side, outline: variant === 'outline' })}
  >
    {variant === 'outline' ? (
      <>
        <path d="M8.5 0C8.5 9 5 13 .5 13.5H10V0Z" stroke="none" />
        <path
          d="M8.5 0C8.5 9 5 13 .5 13.5H10"
          fill="none"
          strokeLinecap="round"
        />
      </>
    ) : (
      <path d="M8 0C8 9 4.5 13.5 0 14H9V0Z" />
    )}
  </svg>
)
