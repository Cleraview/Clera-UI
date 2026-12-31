import type React from 'react'
import { ScrollSpy } from '@ui/components/scroll-spy'
import { cn } from '@ui/utils/tailwind'
import { writeHash } from '@/utils/tabs/docTabs'

export interface TOCItem {
  id: string
  label: string
  children?: TOCItem[]
}

interface TableOfContentsProps {
  items: TOCItem[]
  className?: string
}

const HEADING_OFFSET = 32

const shareHashWithStorybook = (event: React.MouseEvent<HTMLElement>) => {
  const link = (event.target as HTMLElement).closest('a')
  if (!link || !event.defaultPrevented) return
  writeHash(decodeURIComponent(link.hash.slice(1)))
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  items,
  className,
}) => (
  <ScrollSpy
    data-doc-contents
    items={items}
    title="Contents"
    offset={HEADING_OFFSET}
    onClick={shareHashWithStorybook}
    className={cn(
      'sb-unstyled max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain py-space-xs ds-scrollbar-thin',
      className
    )}
    classNames={{
      title: 'font-(family-name:--font-code) font-bold',
      list: 'list-none',
      link: 'font-semibold',
      indicator: 'start-0 w-0.5',
    }}
  />
)
