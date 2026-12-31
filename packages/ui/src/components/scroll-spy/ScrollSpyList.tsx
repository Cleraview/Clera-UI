import { ScrollSpyDotLink } from './ScrollSpyDotLink'
import { ScrollSpyLink } from './ScrollSpyLink'
import { ScrollSpyTickLink } from './ScrollSpyTickLink'
import { cn } from '@/utils/tailwind'
import type { ScrollSpyItem, ScrollSpyListContext } from './types'
import { scrollSpyStyles } from './styles'

interface ScrollSpyListProps extends ScrollSpyListContext {
  items: ScrollSpyItem[]
  isNested?: boolean
}

const LINKS = {
  line: ScrollSpyLink,
  plain: ScrollSpyLink,
  pill: ScrollSpyLink,
  progress: ScrollSpyLink,
  bar: ScrollSpyLink,
  ticks: ScrollSpyTickLink,
  dots: ScrollSpyDotLink,
}

export function ScrollSpyList({
  items,
  isNested = false,
  ...context
}: ScrollSpyListProps) {
  const { variant, classNames } = context
  const Link = LINKS[variant]
  return (
    <ul
      data-slot="list"
      className={cn(
        scrollSpyStyles.list({ variant, isNested }),
        classNames?.list
      )}
    >
      {items.map(item => (
        <li
          key={item.id}
          data-slot="item"
          className={cn(
            scrollSpyStyles.item({ variant }),
            classNames?.item,
            item.classNames?.item
          )}
        >
          <Link {...context} item={item} isNested={isNested} />
          {item.children?.length ? (
            <ScrollSpyList {...context} items={item.children} isNested />
          ) : null}
        </li>
      ))}
    </ul>
  )
}
