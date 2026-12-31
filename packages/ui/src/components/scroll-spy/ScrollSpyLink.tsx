import { cn } from '@/utils/tailwind'
import { linkAttributes } from './_utils'
import type { ScrollSpyLinkProps } from './types'
import { scrollSpyStyles } from './styles'

export function ScrollSpyLink(props: ScrollSpyLinkProps) {
  const { item, variant, classNames } = props
  return (
    <a
      {...linkAttributes(props)}
      className={cn(
        scrollSpyStyles.link({ variant }),
        classNames?.link,
        item.classNames?.link
      )}
    >
      {item.label}
    </a>
  )
}
