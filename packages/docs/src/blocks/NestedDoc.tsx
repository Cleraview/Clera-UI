import React, { useMemo } from 'react'
import { useMDXComponents } from '@storybook/addon-docs/mdx-react-shim'
import type { TOCItem } from './TableOfContents'

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
type HeadingProps = React.HTMLAttributes<HTMLHeadingElement>
type MDXDoc = React.ComponentType<{
  components?: Record<string, React.ComponentType<HeadingProps>>
}>

const HEADINGS: HeadingTag[] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']

export interface NestedDocProps {
  doc: MDXDoc
  idPrefix: string
  headingShift?: number
}

export const prefixToc = (items: TOCItem[], idPrefix: string): TOCItem[] =>
  items.map(item => ({
    ...item,
    id: `${idPrefix}-${item.id}`,
    children: item.children ? prefixToc(item.children, idPrefix) : undefined,
  }))

export const NestedDoc: React.FC<NestedDocProps> = ({
  doc: Doc,
  idPrefix,
  headingShift = 0,
}) => {
  const base = useMDXComponents() as Partial<
    Record<HeadingTag, React.ElementType<HeadingProps>>
  >

  const components = useMemo(() => {
    const mapped: Record<string, React.ComponentType<HeadingProps>> = {}
    HEADINGS.forEach((tag, index) => {
      const target = HEADINGS[Math.min(index + headingShift, 5)]
      const Heading = base[target] ?? target
      const Prefixed = ({ id, ...props }: HeadingProps) => (
        <Heading {...props} id={id ? `${idPrefix}-${id}` : undefined} />
      )
      Prefixed.displayName = `Nested${tag.toUpperCase()}`
      mapped[tag] = Prefixed
    })
    return mapped
  }, [base, idPrefix, headingShift])

  return <Doc components={components} />
}

NestedDoc.displayName = 'NestedDoc'

export const DocSeparator: React.FC = () => (
  <hr className="my-space-3xl! border-0! border-t! border-ds-default!" />
)

DocSeparator.displayName = 'DocSeparator'
