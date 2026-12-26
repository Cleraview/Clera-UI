import type React from 'react'

export type Args = Record<string, unknown>
export type ArgTypes = Record<string, Record<string, unknown> | undefined>
export type Parameters = Record<string, unknown>

export interface StoryContext {
  id: string
  name: string
  title: string
  args: Args
  initialArgs: Args
  argTypes: ArgTypes
  parameters: Parameters
  globals: Record<string, unknown>
  viewMode: 'docs'
  updateArgs: (updated: Args) => void
  resetArgs: (argNames?: string[]) => void
}

export type RenderFn = (args: Args, context: StoryContext) => React.ReactNode
export type Decorator = (
  Story: React.ComponentType,
  context: StoryContext
) => React.ReactNode

export interface StoryAnnotations {
  name?: string
  args?: Args
  argTypes?: ArgTypes
  parameters?: Parameters
  decorators?: Decorator | Decorator[]
  render?: RenderFn
  tags?: string[]
}

export interface MetaAnnotations extends StoryAnnotations {
  title?: string
  component?: React.ComponentType<Args>
}

export type StoriesModule = Record<string, unknown> & {
  default?: MetaAnnotations
}

export interface ResolvedStory {
  id: string
  name: string
  exportName: string
  title: string
  component?: React.ComponentType<Args>
  initialArgs: Args
  argTypes: ArgTypes
  parameters: Parameters
  decorators: Decorator[]
  render: RenderFn
  tags: string[]
}

export interface ResolvedMeta {
  title: string
  component?: React.ComponentType<Args>
  argTypes: ArgTypes
  parameters: Parameters
  tags: string[]
}

export type Listener = (payload: never) => void

export interface Channel {
  on: (event: string, listener: Listener) => void
  off: (event: string, listener: Listener) => void
  emit: (event: string, payload: unknown) => void
}

export interface DocsPageValue {
  modules: StoriesModule[]
  meta: ResolvedMeta
  channel: Channel
  resolveStory: (of: unknown) => ResolvedStory | undefined
  argsOf: (story: ResolvedStory) => Args
}
