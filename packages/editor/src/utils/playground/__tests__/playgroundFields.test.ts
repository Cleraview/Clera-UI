import React from 'react'
import {
  cloneDraft,
  describeReadOnly,
  getIn,
  itemTitle,
  kindOf,
  knownFields,
  moveItem,
  newItem,
  resolveOptions,
  setIn,
  summarizeValue,
  updateList,
} from '@editor/utils/playground/playgroundFields'

const FiHome = () => null
const noop = () => undefined

describe('kindOf', () => {
  it('tells editable values from JSX, functions and other objects', () => {
    expect(kindOf('a')).toBe('string')
    expect(kindOf(1)).toBe('number')
    expect(kindOf(false)).toBe('boolean')
    expect(kindOf([])).toBe('array')
    expect(kindOf({})).toBe('object')
    expect(kindOf(React.createElement(FiHome))).toBe('element')
    expect(kindOf(noop)).toBe('function')
    expect(kindOf(new Date(0))).toBe('other')
    expect(kindOf(undefined)).toBe('empty')
  })
})

describe('describeReadOnly', () => {
  it('names JSX and functions', () => {
    expect(describeReadOnly(React.createElement(FiHome))).toBe('<FiHome />')
    expect(describeReadOnly(React.createElement('span'))).toBe('<span />')
    expect(describeReadOnly(FiHome)).toBe('FiHome')
    expect(describeReadOnly(() => undefined)).toBe('Function')
  })
})

describe('itemTitle', () => {
  it('prefers label, title, name and value, then the first text', () => {
    expect(itemTitle({ href: '#', label: 'Home' }, 0)).toBe('Home')
    expect(itemTitle({ name: 'Daniela' }, 0)).toBe('Daniela')
    expect(itemTitle({ href: '#docs' }, 0)).toBe('#docs')
    expect(itemTitle({ type: 'separator' }, 0)).toBe('separator')
    expect(itemTitle('Log out', 3)).toBe('Log out')
    expect(itemTitle({ count: 1 }, 2)).toBe('Item 3')
  })
})

describe('summarizeValue', () => {
  it('counts items and previews their titles', () => {
    expect(summarizeValue([{ label: 'Home' }, { label: 'Docs' }])).toEqual({
      count: '2 items',
      preview: 'Home · Docs',
      empty: false,
    })
    expect(summarizeValue(['a'])).toMatchObject({ count: '1 item' })
    expect(summarizeValue([])).toMatchObject({ count: 'No items', empty: true })
  })

  it('counts keys that have a value on objects', () => {
    expect(
      summarizeValue({ track: 'bg-a', indicator: undefined, size: 2 })
    ).toEqual({
      count: '2 keys set',
      preview: 'track: "bg-a" · size: 2',
      empty: false,
    })
    expect(summarizeValue(undefined)).toMatchObject({
      count: 'Not set',
      empty: true,
    })
  })
})

describe('knownFields', () => {
  it('collects keys across items in first seen order', () => {
    const fields = knownFields([
      { type: 'label', label: 'Account' },
      { label: 'Profile', icon: FiHome, shortcut: undefined },
      { shortcut: '⌘B' },
      'Log out',
    ])
    expect(fields.map(field => [field.key, field.kind])).toEqual([
      ['type', 'string'],
      ['label', 'string'],
      ['icon', 'function'],
      ['shortcut', 'string'],
    ])
  })
})

describe('newItem', () => {
  it('copies fields every item has with blank values', () => {
    expect(
      newItem([
        { label: 'Home', href: '#', onClick: noop },
        { label: 'Members', count: 2 },
      ])
    ).toEqual({ label: '' })
  })

  it('uses the first option for listed fields', () => {
    expect(
      newItem([{ type: 'item', label: 'A' }], {
        type: { options: ['label', 'item'] },
      })
    ).toEqual({ type: 'label', label: '' })
  })

  it('follows primitive lists and the template', () => {
    expect(newItem(['a', 'b'])).toBe('')
    expect(newItem([1, 2])).toBe(0)
    expect(newItem([], { $template: { label: 'New page' } })).toEqual({
      label: 'New page',
    })
  })
})

describe('resolveOptions', () => {
  it('reads listed options or another arg', () => {
    expect(
      resolveOptions({ options: ['a', { value: 'b', label: 'B' }] }, {})
    ).toEqual([
      { value: 'a', label: 'a' },
      { value: 'b', label: 'B' },
    ])
    expect(
      resolveOptions(
        { optionsFrom: 'options' },
        { options: [{ value: 'x', label: 'X' }, 'y', { label: 'no value' }] }
      )
    ).toEqual([
      { value: 'x', label: 'X' },
      { value: 'y', label: 'y' },
    ])
    expect(resolveOptions(undefined, {})).toBeUndefined()
  })
})

describe('path helpers', () => {
  const icon = React.createElement(FiHome)
  const root = { items: [{ label: 'A', icon, onClick: noop }, { label: 'B' }] }

  it('reads and writes without touching JSX and functions', () => {
    const next = setIn(root, ['items', 0, 'label'], 'Changed') as typeof root
    expect(getIn(next, ['items', 0, 'label'])).toBe('Changed')
    expect(next.items[0].icon).toBe(icon)
    expect(next.items[0].onClick).toBe(noop)
    expect(root.items[0].label).toBe('A')
  })

  it('removes a key when set to undefined', () => {
    const next = setIn(root, ['items', 1, 'label'], undefined) as typeof root
    expect(next.items[1]).toEqual({})
  })

  it('updates and reorders lists', () => {
    const next = updateList(root, ['items'], list =>
      moveItem(list, 0, 1)
    ) as typeof root
    expect(next.items.map(item => item.label)).toEqual(['B', 'A'])
    expect(moveItem(['a', 'b'], 0, -1)).toEqual(['a', 'b'])
  })

  it('clones plain data and keeps references to JSX and functions', () => {
    const copy = cloneDraft(root)
    expect(copy).not.toBe(root)
    expect(copy.items[0]).not.toBe(root.items[0])
    expect(copy.items[0].icon).toBe(icon)
  })
})
