import fs from 'fs'
import path from 'path'
import type { ComponentType, ReactNode } from 'react'
import { renderToString } from 'react-dom/server'

jest.mock('storybook/actions', () => ({ action: () => () => undefined }))
jest.mock('storybook/preview-api', () => ({
  useArgs: () => [{}, () => undefined, () => undefined],
}))

type Args = Record<string, unknown>
type StoryContext = { args: Args; parameters: Args; globals: Args }
type Render = (args: Args, context: StoryContext) => ReactNode
type ArgTypes = Record<string, { mapping?: Args }>
type StoryDefinition = {
  args?: Args
  argTypes?: ArgTypes
  render?: Render
  parameters?: Args
}
type StoryMeta = StoryDefinition & { component?: ComponentType<Args> }
type Story = StoryDefinition | Render
type StoryModule = { default: StoryMeta } & Record<string, Story>

const COMPONENTS_DIR = path.resolve(__dirname, '../src/components')

const storyFiles = fs
  .readdirSync(COMPONENTS_DIR, { recursive: true, encoding: 'utf-8' })
  .filter(file => file.endsWith('.stories.tsx'))
  .sort()

const applyMapping = (args: Args, argTypes: ArgTypes) =>
  Object.fromEntries(
    Object.entries(args).map(([name, value]) => {
      const mapping = argTypes[name]?.mapping
      const isMapped = mapping && String(value) in mapping
      return [name, isMapped ? mapping[String(value)] : value]
    })
  )

const toDefinition = (story: Story): StoryDefinition =>
  typeof story === 'function' ? { ...story, render: story } : story

const createStory = (meta: StoryMeta, story: StoryDefinition) => {
  const args = applyMapping(
    { ...meta.args, ...story.args },
    { ...meta.argTypes, ...story.argTypes }
  )
  const parameters = { ...meta.parameters, ...story.parameters }
  const render = story.render ?? meta.render
  const Component = meta.component

  return function Story() {
    if (render) return render(args, { args, parameters, globals: {} })
    if (!Component) throw new Error('The story has no component to render')
    return <Component {...args} />
  }
}

describe.each(storyFiles)('%s on the server', file => {
  const { default: meta, ...stories } = jest.requireActual<StoryModule>(
    path.join(COMPONENTS_DIR, file)
  )

  it.each(Object.keys(stories))('renders %s', name => {
    const Story = createStory(meta, toDefinition(stories[name]))

    expect(typeof window).toBe('undefined')
    expect(() => renderToString(<Story />)).not.toThrow()
  })
})
