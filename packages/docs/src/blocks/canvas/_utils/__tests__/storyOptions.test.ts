import {
  readCanvasOptionGroups,
  resolveOptionArgs,
  resolveOptionDefaults,
  resolveOptionValues,
  type CanvasOptionGroup,
} from '@/blocks/canvas/_utils/storyOptions'

const groups: CanvasOptionGroup[] = [
  {
    title: 'Content',
    items: [
      {
        key: 'longText',
        label: 'Long text',
        type: 'switch',
        default: false,
        args: isOn => (isOn ? { description: 'Long' } : {}),
      },
      {
        key: 'closable',
        label: 'Closable',
        type: 'switch',
        default: args => Boolean(args.closable),
        args: isOn => ({ closable: isOn }),
      },
    ],
  },
  {
    title: 'Size',
    items: [
      {
        key: 'size',
        label: 'Size',
        type: 'select',
        choices: [
          { value: 'sm', label: 'Small' },
          { value: 'md', label: 'Medium' },
        ],
        args: size => ({ size }),
      },
    ],
  },
]

describe('storyOptions', () => {
  it('reads valid option groups from story parameters', () => {
    expect(readCanvasOptionGroups({ canvas: { options: groups } })).toEqual(
      groups
    )
    expect(readCanvasOptionGroups({})).toEqual([])
    expect(
      readCanvasOptionGroups({
        canvas: { options: [{ title: 'Broken', items: [{ key: 'x' }] }] },
      })
    ).toEqual([])
  })

  it('resolves defaults from values, story args or the first choice', () => {
    expect(resolveOptionDefaults(groups, { closable: true })).toEqual({
      longText: false,
      closable: true,
      size: 'sm',
    })
  })

  it('uses stored values only when they fit the option', () => {
    const defaults = { longText: false, closable: false, size: 'sm' }
    expect(
      resolveOptionValues(groups, defaults, {
        longText: true,
        closable: 'yes',
        size: 'xl',
        removed: true,
      })
    ).toEqual({ longText: true, closable: false, size: 'sm' })
  })

  it('builds args only for options that differ from their defaults', () => {
    const defaults = { longText: false, closable: true, size: 'sm' }
    expect(resolveOptionArgs(groups, defaults, defaults)).toEqual({})
    expect(
      resolveOptionArgs(
        groups,
        { longText: true, closable: false, size: 'md' },
        defaults
      )
    ).toEqual({ description: 'Long', closable: false, size: 'md' })
  })
})
