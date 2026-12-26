'use client'

import { createContext, useContext, useEffect, useMemo } from 'react'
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

type Listener = (payload: never) => void

export interface Channel {
  on: (event: string, listener: Listener) => void
  off: (event: string, listener: Listener) => void
  emit: (event: string, payload: unknown) => void
}

export const STORY_EVENTS = {
  update: 'updateStoryArgs',
  updated: 'storyArgsUpdated',
  reset: 'resetStoryArgs',
  action: 'storybook/actions/action-event',
} as const

const kebab = (value: string) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()

const startCase = (value: string) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/^\w/, letter => letter.toUpperCase())

const toArray = <T,>(value: T | T[] | undefined): T[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value]

export const storyIdOf = (title: string, exportName: string) =>
  `${kebab(title.replace(/\//g, '-'))}--${kebab(exportName)}`

const defaultRender =
  (component?: React.ComponentType<Args>): RenderFn =>
  args => {
    if (!component) return null
    const Component = component
    return <Component {...args} />
  }

export const createChannel = (): Channel => {
  const listeners = new Map<string, Set<Listener>>()
  return {
    on: (event, listener) => {
      const set = listeners.get(event) ?? new Set()
      set.add(listener)
      listeners.set(event, set)
    },
    off: (event, listener) => listeners.get(event)?.delete(listener),
    emit: (event, payload) =>
      listeners
        .get(event)
        ?.forEach(listener => (listener as (value: unknown) => void)(payload)),
  }
}

let activeChannel: Channel | undefined

export const getActiveChannel = () => activeChannel

export interface DocsPageValue {
  modules: StoriesModule[]
  meta: ResolvedMeta
  channel: Channel
  resolveStory: (of: unknown) => ResolvedStory | undefined
  argsOf: (story: ResolvedStory) => Args
}

export const createDocsPage = (modules: StoriesModule[]): DocsPageValue => {
  const channel = createChannel()
  const primary = modules[0]?.default ?? {}
  const meta: ResolvedMeta = {
    title: primary.title ?? '',
    component: primary.component,
    argTypes: primary.argTypes ?? {},
    parameters: primary.parameters ?? {},
    tags: primary.tags ?? [],
  }

  const cache = new Map<unknown, ResolvedStory>()
  const args = new Map<string, Args>()

  const resolveStory = (of: unknown): ResolvedStory | undefined => {
    if (!of) return undefined
    const cached = cache.get(of)
    if (cached) return cached
    for (const module of modules) {
      const exportName = Object.keys(module).find(
        key => key !== 'default' && module[key] === of
      )
      if (!exportName) continue
      const moduleMeta = module.default ?? {}
      const story: StoryAnnotations =
        typeof of === 'function'
          ? { render: of as RenderFn }
          : (of as StoryAnnotations)
      const title = moduleMeta.title ?? meta.title
      const resolved: ResolvedStory = {
        id: storyIdOf(title, exportName),
        name: story.name ?? startCase(exportName),
        exportName,
        title,
        component: moduleMeta.component,
        initialArgs: { ...moduleMeta.args, ...story.args },
        argTypes: { ...moduleMeta.argTypes, ...story.argTypes },
        parameters: { ...moduleMeta.parameters, ...story.parameters },
        decorators: [
          ...toArray(story.decorators),
          ...toArray(moduleMeta.decorators),
        ],
        render:
          story.render ??
          moduleMeta.render ??
          defaultRender(moduleMeta.component),
        tags: [...(moduleMeta.tags ?? []), ...(story.tags ?? [])],
      }
      cache.set(of, resolved)
      return resolved
    }
    return undefined
  }

  const argsOf = (story: ResolvedStory) => {
    const current = args.get(story.id)
    if (current) return current
    args.set(story.id, story.initialArgs)
    return story.initialArgs
  }

  const findById = (storyId: string) =>
    [...cache.values()].find(story => story.id === storyId)

  channel.on(STORY_EVENTS.update, ((payload: {
    storyId: string
    updatedArgs: Args
  }) => {
    const story = findById(payload.storyId)
    if (!story) return
    const next = { ...argsOf(story), ...payload.updatedArgs }
    args.set(story.id, next)
    channel.emit(STORY_EVENTS.updated, { storyId: story.id, args: next })
  }) as Listener)

  channel.on(STORY_EVENTS.reset, ((payload: {
    storyId: string
    argNames?: string[]
  }) => {
    const story = findById(payload.storyId)
    if (!story) return
    const current = argsOf(story)
    const next = payload.argNames
      ? {
          ...current,
          ...Object.fromEntries(
            payload.argNames.map(name => [name, story.initialArgs[name]])
          ),
        }
      : story.initialArgs
    args.set(story.id, next)
    channel.emit(STORY_EVENTS.updated, { storyId: story.id, args: next })
  }) as Listener)

  return { modules, meta, channel, resolveStory, argsOf }
}

const DocsPageContext = createContext<DocsPageValue | null>(null)

export const useDocsPage = () => {
  const value = useContext(DocsPageContext)
  if (!value) throw new Error('Docs blocks must render inside a docs page')
  return value
}

export const DocsPageProvider: React.FC<{
  modules: StoriesModule[]
  children: React.ReactNode
}> = ({ modules, children }) => {
  const value = useMemo(() => createDocsPage(modules), [modules])
  useEffect(() => {
    activeChannel = value.channel
    return () => {
      if (activeChannel === value.channel) activeChannel = undefined
    }
  }, [value])
  return (
    <DocsPageContext.Provider value={value}>
      {children}
    </DocsPageContext.Provider>
  )
}
