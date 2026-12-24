'use client'

import { createContext, useContext, useMemo } from 'react'
import type React from 'react'
import { CodeBlock } from '@ui/components/code-block'
import { PropsTable } from '@clera/docs/blocks/PropsTable'
import { StoryRenderer } from './StoryRenderer'
import { useDocsPage, type DocsPageValue, type StoriesModule } from './docsPage'

export const Meta: React.FC<Record<string, unknown>> = () => null

export const Markdown: React.FC<{
  children?: React.ReactNode | React.ComponentType
}> = ({ children: Content }) =>
  typeof Content === 'function' ? <Content /> : <>{Content}</>

const isModule = (value: unknown): value is StoriesModule =>
  typeof value === 'object' && value !== null && 'default' in value

const resolveMeta = (page: DocsPageValue, of: unknown) => {
  const module = isModule(of) ? of : undefined
  const meta = module?.default
  if (!meta) return page.meta
  return {
    title: meta.title ?? page.meta.title,
    component: meta.component,
    argTypes: meta.argTypes ?? {},
    parameters: meta.parameters ?? {},
    tags: meta.tags ?? [],
  }
}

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
  return <StoryRenderer story={story} />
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

interface DocsContextValue {
  channel: DocsPageValue['channel'] | undefined
  getStoryContext: (story: { id: string }) => { args: Record<string, unknown> }
}

const fallback: DocsContextValue = {
  channel: undefined,
  getStoryContext: () => ({ args: {} }),
}

export const DocsContext = createContext<DocsContextValue>(fallback)

export const DocsContextBridge: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const page = useDocsPage()
  const value = useMemo<DocsContextValue>(
    () => ({
      channel: page.channel,
      getStoryContext: story => {
        const resolved = [...page.modules]
          .flatMap(module => Object.values(module))
          .map(candidate => page.resolveStory(candidate))
          .find(candidate => candidate?.id === story.id)
        return { args: resolved ? page.argsOf(resolved) : {} }
      },
    }),
    [page]
  )
  return <DocsContext.Provider value={value}>{children}</DocsContext.Provider>
}

export const useDocsContext = () => useContext(DocsContext)
