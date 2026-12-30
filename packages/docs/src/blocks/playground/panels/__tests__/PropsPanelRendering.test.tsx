import { render } from '@testing-library/react'
import { PropsPanel } from '../PropsPanel'
import type { PlaygroundArgs } from '@/blocks/playground/types'

const renderedNames: string[] = []

jest.mock('../PropControl', () => ({
  PropControl: ({ name }: { name: string }) => {
    renderedNames.push(name)
    return <span>{name}</span>
  },
}))

const argTypes = {
  label: { control: 'text' },
  classNames: { control: 'object' },
  isOpen: { control: 'boolean' },
}

const initialArgs: PlaygroundArgs = {
  label: 'Title',
  classNames: { header: 'p-2' },
  isOpen: false,
}

const onChange = jest.fn()
const onReset = jest.fn()

const panel = (args: PlaygroundArgs) => (
  <PropsPanel
    args={args}
    initialArgs={initialArgs}
    argTypes={argTypes}
    onChange={onChange}
    onReset={onReset}
  />
)

describe('PropsPanel rendering', () => {
  beforeEach(() => {
    renderedNames.length = 0
  })

  it('renders only the row whose value changed', () => {
    const { rerender } = render(panel(initialArgs))
    renderedNames.length = 0
    rerender(
      panel({
        ...initialArgs,
        label: 'New title',
        classNames: { header: 'p-2' },
      })
    )
    expect(renderedNames).toEqual(['label'])
  })

  it('renders a row again when its object value changes', () => {
    const { rerender } = render(panel(initialArgs))
    renderedNames.length = 0
    rerender(panel({ ...initialArgs, classNames: { header: 'p-4' } }))
    expect(renderedNames).toEqual(['classNames'])
  })
})
