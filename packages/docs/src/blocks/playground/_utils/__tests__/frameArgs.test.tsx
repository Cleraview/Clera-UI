import { toFrameArgs } from '@/blocks/playground/_utils/frameArgs'

describe('toFrameArgs', () => {
  it('keeps plain values', () => {
    const args = { title: 'Advanced', open: true, size: 'md', count: 2 }
    expect(toFrameArgs(args)).toEqual(args)
  })

  it('drops args that are React elements', () => {
    expect(toFrameArgs({ title: 'Advanced', children: <p>Body</p> })).toEqual({
      title: 'Advanced',
    })
  })

  it('drops args that hold React elements deeper inside', () => {
    const items = [{ value: 'one', title: 'One', content: <p>One</p> }]
    expect(toFrameArgs({ items, variant: 'outline' })).toEqual({
      variant: 'outline',
    })
  })

  it('keeps arrays and objects without elements', () => {
    const items = [{ value: 'one', title: 'One', content: 'Text' }]
    expect(toFrameArgs({ items })).toEqual({ items })
  })

  it('handles circular objects', () => {
    const circular: Record<string, unknown> = { name: 'loop' }
    circular.self = circular
    expect(toFrameArgs({ circular })).toEqual({ circular })
  })
})
