import type { MouseEvent } from 'react'
import type { ScrollSpyLinkProps } from '../types'

export const linkAttributes = ({
  item: { id },
  activeId,
  onLinkClick,
}: ScrollSpyLinkProps) => ({
  href: `#${id}`,
  'data-slot': 'link',
  'data-scroll-spy-target': id,
  'aria-current': id === activeId ? ('location' as const) : undefined,
  onClick: (event: MouseEvent<HTMLAnchorElement>) => onLinkClick(event, id),
})
