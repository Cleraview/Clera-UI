import React from 'react'
import { buildJsonRules } from '../jsonRules'
import { checkJsonText } from '../checkJsonText'
import { formatJson, toEditorValue, type StoryValues } from '../storyValues'
import { closestKey } from '../closestKey'

const FiHome = () => null
const icon = React.createElement(FiHome)
const onClick = () => undefined

const slotRules = buildJsonRules(
  { $keys: { options: ['header', 'title', 'content'], strict: true } },
  'Partial<Record<Slot, string>>'
)

describe('checkJsonText', () => {
  it('returns the value when the text follows the rules', () => {
    const result = checkJsonText(
      '{ "header": "py-2" }',
      slotRules,
      false,
      new Map()
    )
    expect(result).toEqual({
      isParsed: true,
      value: { header: 'py-2' },
      issues: [],
    })
  })

  it('points unknown keys and wrong types at their line', () => {
    const text = '{\n  "headr": "py-2",\n  "title": 4\n}'
    const { issues } = checkJsonText(text, slotRules, false, new Map())
    expect(issues).toEqual([
      {
        line: 2,
        column: 3,
        path: ['headr'],
        message: '"headr" is not a known key. Did you mean "header"?',
      },
      {
        line: 3,
        column: 3,
        path: ['title'],
        message: '"title" must be a string, got a number',
      },
    ])
  })

  it('checks the root shape', () => {
    expect(
      checkJsonText('{}', buildJsonRules(), true, new Map()).issues[0].message
    ).toBe('Expected an array of items, like [ ... ]')
    expect(
      checkJsonText('[]', buildJsonRules(), false, new Map()).issues[0].message
    ).toBe('Expected an object, like { ... }')
  })

  it('checks listed values', () => {
    const rules = buildJsonRules({ type: { options: ['item', 'separator'] } })
    const { issues } = checkJsonText(
      '[{ "type": "divider" }]',
      rules,
      true,
      new Map()
    )
    expect(issues[0].message).toBe('"type" must be one of item, separator')
  })

  it('round trips JSX and functions through story markers', () => {
    const storyValues: StoryValues = new Map()
    const text = formatJson(
      toEditorValue([{ label: 'Home', icon, onClick }], storyValues)
    )
    expect(text).toContain('"$jsx <FiHome />"')
    expect(text).toContain('"$fn onClick"')

    const result = checkJsonText(text, buildJsonRules(), true, storyValues)
    expect(result.issues).toEqual([])
    const [item] = result.value as { icon: unknown; onClick: unknown }[]
    expect(item.icon).toBe(icon)
    expect(item.onClick).toBe(onClick)
  })

  it('rejects edited story markers', () => {
    const { issues } = checkJsonText(
      '[{ "icon": "$jsx <Other />" }]',
      buildJsonRules(),
      true,
      new Map()
    )
    expect(issues[0].message).toMatch(/is not a value from this story/)
  })
})

describe('closestKey', () => {
  it('suggests a close match and nothing for distant ones', () => {
    expect(closestKey('Titel', ['title', 'header'])).toBe('title')
    expect(closestKey('zzz', ['title', 'header'])).toBeUndefined()
  })

  it('checks class names under class keys only', () => {
    const text = '{\n  "header": "p-4;m-2",\n  "title": "hover:"\n}'
    const { issues } = checkJsonText(
      text,
      slotRules,
      false,
      new Map(),
      key => key === 'header'
    )
    expect(issues).toEqual([
      {
        line: 2,
        column: 3,
        path: ['header'],
        message: '"p-4;m-2" uses ";", which is not allowed in a class name',
      },
    ])
  })
})
