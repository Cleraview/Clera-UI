import type React from 'react'
import { createChannel } from './channel'
import { STORY_EVENTS } from './storyEvents'
import { storyIdOf, toStartCase } from './storyId'
import type {
  Args,
  DocsPageValue,
  Listener,
  RenderFn,
  ResolvedMeta,
  ResolvedStory,
  StoriesModule,
  StoryAnnotations,
} from './types'

const toArray = <T,>(value: T | T[] | undefined): T[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value]

const defaultRender =
  (component?: React.ComponentType<Args>): RenderFn =>
  args => {
    if (!component) return null
    const Component = component
    return <Component {...args} />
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
        name: story.name ?? toStartCase(exportName),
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
