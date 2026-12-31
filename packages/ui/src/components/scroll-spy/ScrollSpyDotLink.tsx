import { cn } from '@/utils/tailwind'
import { useRevealedLabel } from './_hooks/useRevealedLabel'
import { linkAttributes } from './_utils'
import type { ScrollSpyLinkProps } from './types'
import { scrollSpyDotsStyles } from './styles'

export function ScrollSpyDotLink(props: ScrollSpyLinkProps) {
  const { item, activeId, align, classNames } = props
  const { isOpen, revealProps } = useRevealedLabel()
  return (
    <a
      {...linkAttributes(props)}
      {...revealProps}
      className={cn(
        scrollSpyDotsStyles.link,
        classNames?.link,
        item.classNames?.link
      )}
    >
      <span
        aria-hidden
        data-slot="dot"
        data-active={item.id === activeId ? '' : undefined}
        className={cn(
          scrollSpyDotsStyles.dot,
          classNames?.dot,
          item.classNames?.dot
        )}
      />
      <span
        data-slot="label"
        data-open={isOpen ? '' : undefined}
        className={cn(
          scrollSpyDotsStyles.label({ align }),
          classNames?.label,
          item.classNames?.label
        )}
      >
        {item.label}
      </span>
    </a>
  )
}
