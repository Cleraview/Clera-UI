import type { BubbleSide, BubbleVariant } from './Bubble'
import { styles } from './styles'

export type BubbleTailPlacement = 'top' | 'center' | 'bottom'

const PATHS = {
  corner: {
    fill: 'M8 0C8 9 4.5 13.5 0 14H9V0Z',
    outlineFill: 'M8.5 0C8.5 9 5 13 .5 13.5H10V0Z',
    outlineStroke: 'M8.5 0C8.5 9 5 13 .5 13.5H10',
  },
  center: {
    fill: 'M9 0C9 4 0 5.5 0 7S9 10 9 14Z',
    outlineFill: 'M8.5 0C8.5 4 .5 5.5 .5 7S8.5 10 8.5 14H10V0Z',
    outlineStroke: 'M8.5 0C8.5 4 .5 5.5 .5 7S8.5 10 8.5 14',
  },
}

export const BubbleTail = ({
  side,
  variant,
  placement = 'bottom',
}: {
  side: BubbleSide
  variant: BubbleVariant
  placement?: BubbleTailPlacement
}) => {
  const path = PATHS[placement === 'center' ? 'center' : 'corner']
  return (
    <svg
      aria-hidden="true"
      data-testid="bubble-tail"
      data-placement={placement}
      viewBox={variant === 'outline' ? '0 0 10 14' : '0 0 9 14'}
      className={styles.tail({
        side,
        placement,
        outline: variant === 'outline',
      })}
    >
      {variant === 'outline' ? (
        <>
          <path d={path.outlineFill} stroke="none" />
          <path d={path.outlineStroke} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <path d={path.fill} />
      )}
    </svg>
  )
}
