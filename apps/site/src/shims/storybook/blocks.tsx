'use client'

import type React from 'react'
import { CodeBlock } from '@ui/components/code-block'
import { PropsTable } from '@clera/docs/blocks/PropsTable'
import { StoryRenderer } from '~/components/docs/story/StoryRenderer'
import { useDocsPage } from '~/contexts/docs-page/DocsPageContext'
import { isModule, resolveMeta } from '~/utils/storybook/resolveMeta'

export { DocsContext, useDocsContext } from '~/contexts/docs/DocsContext'

export const Meta: React.FC<Record<string, unknown>> = () => null

export const Markdown: React.FC<{
  children?: React.ReactNode | React.ComponentType
}> = ({ children: Content }) =>
  typeof Content === 'function' ? <Content /> : <>{Content}</>

export const useOf = (of: unknown, validTypes?: string[]) => {
  const page = useDocsPage()
  if (of === 'meta' || isModule(of) || validTypes?.includes('meta')) {
    const meta = resolveMeta(page, of === 'meta' ? undefined : of)
    return { type: 'meta' as const, preparedMeta: meta, csfFile: { meta } }
  }
  const story = page.resolveStory(of)
  if (!story)
    throw new Error('Story not found in the stories imported by this page')
  return { type: 'story' as const, story }
}

export const Story: React.FC<{
  of: unknown
  inline?: boolean
  height?: string
}> = ({ of }) => {
  const page = useDocsPage()
  const story = page.resolveStory(of)
  if (!story) {
    return (
      <p role="alert" className="text-ds-destructive">
        This story is not exported by the stories this page imports.
      </p>
    )
  }
  return (
    <div className="sb-story sb-unstyled">
      <div>
        <StoryRenderer story={story} />
      </div>
    </div>
  )
}

export const Source: React.FC<{
  code?: string
  language?: string
  dark?: boolean
  className?: string
}> = ({ code = '', language = 'tsx', className }) => (
  <div className={className}>
    <CodeBlock
      code={code}
      language={language}
      dedent
      lineNumbers={false}
      copyable={false}
      classNames={{ header: 'hidden', root: 'rounded-none border-0' }}
    />
  </div>
)

export const ArgTypes: React.FC<{ of?: unknown }> = () => <PropsTable />

const headingTag =
  (Tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') =>
  (props: React.ComponentProps<'h2'>) => <Tag {...props} />

export const HeadersMdx = {
  h1: headingTag('h1'),
  h2: headingTag('h2'),
  h3: headingTag('h3'),
  h4: headingTag('h4'),
  h5: headingTag('h5'),
  h6: headingTag('h6'),
}
