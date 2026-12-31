import { cn } from '@/utils/tailwind'
import { linkAttributes } from './_utils'
import type { ScrollSpyLinkProps } from './types'
import { scrollSpyTicksStyles } from './styles'

export function ScrollSpyTickLink(props: ScrollSpyLinkProps) {
  const { item, isNested, activeId, align, isOpen, classNames } = props
  const openState = isOpen ? '' : undefined
  return (
    <a
      {...linkAttributes(props)}
      data-open={openState}
      className={cn(
        scrollSpyTicksStyles.link({ align }),
        classNames?.link,
        item.classNames?.link
      )}
    >
      <span
        data-slot="label"
        data-open={openState}
        className={cn(
          scrollSpyTicksStyles.label({ align }),
          classNames?.label,
          item.classNames?.label
        )}
      >
        {item.label}
      </span>
      <span
        aria-hidden
        data-slot="tick"
        data-open={openState}
        data-active={item.id === activeId ? '' : undefined}
        className={cn(
          scrollSpyTicksStyles.tick({ isNested }),
          classNames?.tick,
          item.classNames?.tick
        )}
      />
    </a>
  )
}
