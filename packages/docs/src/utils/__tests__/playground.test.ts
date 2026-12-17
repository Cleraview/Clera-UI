import {
  buildPlaygroundCode,
  isActionArg,
  isDefaultValue,
  mergeImports,
  parseDefault,
  resolveControl,
  splitDescription,
  summarizePayload,
} from '../playground'

describe('resolveControl', () => {
  it('maps Storybook control types to our controls', () => {
    expect(resolveControl({ control: 'boolean' })).toBe('boolean')
    expect(resolveControl({ control: { type: 'select' } })).toBe('select')
    expect(resolveControl({ control: { type: 'inline-radio' } })).toBe('radio')
    expect(resolveControl({ control: 'text' })).toBe('text')
    expect(resolveControl({ control: 'range' })).toBe('number')
    expect(resolveControl({ control: 'object' })).toBe('json')
    expect(resolveControl({ control: 'color' })).toBe('color')
  })

  it('falls back to a select when only options are given', () => {
    expect(resolveControl({ options: ['a', 'b'] })).toBe('select')
  })

  it('skips disabled, actions and rows without a control', () => {
    expect(resolveControl({ control: false })).toBeNull()
    expect(
      resolveControl({ control: { type: 'object', disable: true } })
    ).toBeNull()
    expect(resolveControl({ action: 'clicked' })).toBeNull()
    expect(
      resolveControl({
        control: 'object',
        table: { type: { summary: 'ReactNode' } },
      })
    ).toBeNull()
    expect(
      resolveControl({ control: 'text', table: { disable: true } })
    ).toBeNull()
  })
})

describe('isActionArg', () => {
  it('detects action argTypes and on* names', () => {
    expect(isActionArg('onClose', {})).toBe(true)
    expect(isActionArg('afterClose', { action: 'after' })).toBe(true)
    expect(isActionArg('online', {})).toBe(false)
  })
})

describe('parseDefault and isDefaultValue', () => {
  it('parses table summaries', () => {
    expect(parseDefault('false')).toBe(false)
    expect(parseDefault('12')).toBe(12)
    expect(parseDefault("'auto'")).toBe('auto')
    expect(parseDefault('""')).toBe('')
    expect(parseDefault('undefined')).toBeUndefined()
  })

  it('treats empty values and matching defaults as default', () => {
    const argType = { table: { defaultValue: { summary: 'primary' } } }
    expect(isDefaultValue('primary', argType)).toBe(true)
    expect(isDefaultValue('success', argType)).toBe(false)
    expect(isDefaultValue('', {})).toBe(true)
    expect(isDefaultValue(false, {})).toBe(true)
    expect(isDefaultValue(true, {})).toBe(false)
  })
})

describe('splitDescription', () => {
  it('keeps the first sentence as the short text', () => {
    expect(
      splitDescription(
        'Vertical position. <code>auto</code> aligns to the top.'
      )
    ).toEqual({
      short: 'Vertical position.',
      full: 'Vertical position. auto aligns to the top.',
      truncated: true,
    })
  })

  it('marks single sentences as not truncated', () => {
    expect(splitDescription('The main title.').truncated).toBe(false)
  })
})

describe('mergeImports', () => {
  it('merges named imports and puts react first', () => {
    expect(
      mergeImports([
        "import { Alert } from '@clera/ui'",
        "import { AiOutlineInfoCircle } from 'react-icons/ai'",
        "import { useState } from 'react'",
        "import { Button } from '@clera/ui'",
      ])
    ).toEqual([
      "import { useState } from 'react'",
      "import { Alert, Button } from '@clera/ui'",
      "import { AiOutlineInfoCircle } from 'react-icons/ai'",
    ])
  })
})

describe('buildPlaygroundCode', () => {
  const argTypes = {
    variant: { table: { defaultValue: { summary: 'primary' } } },
    title: { table: { defaultValue: { summary: '' } } },
    closable: { table: { defaultValue: { summary: 'false' } } },
    truncate: { table: { defaultValue: { summary: 'true' } } },
    icon: {},
    onClose: { action: 'closed' },
  }

  it('renders a bare component when every prop is default', () => {
    expect(
      buildPlaygroundCode({
        component: 'Alert',
        args: { variant: 'primary', closable: false },
        argTypes,
      })
    ).toBe(
      [
        "import { Alert } from '@clera/ui'",
        '',
        'export function AlertExample() {',
        '  return (',
        '    <Alert />',
        '  )',
        '}',
        '',
      ].join('\n')
    )
  })

  it('writes changed props, mapped values and action handlers', () => {
    const code = buildPlaygroundCode({
      component: 'Alert',
      args: {
        variant: 'success',
        title: 'Say "hi"',
        closable: true,
        truncate: false,
        icon: 'info',
        onClose: () => undefined,
      },
      argTypes,
      code: {
        props: {
          icon: {
            info: {
              jsx: '<AiOutlineInfoCircle />',
              imports: ["import { AiOutlineInfoCircle } from 'react-icons/ai'"],
            },
          },
        },
      },
      actions: {
        onClose: {
          handler: '() => setDismissed(true)',
          hooks: ['const [dismissed, setDismissed] = useState(false)'],
          imports: ["import { useState } from 'react'"],
          guard: 'if (dismissed) return null',
        },
      },
    })
    expect(code).toBe(
      [
        "import { useState } from 'react'",
        "import { Alert } from '@clera/ui'",
        "import { AiOutlineInfoCircle } from 'react-icons/ai'",
        '',
        'export function AlertExample() {',
        '  const [dismissed, setDismissed] = useState(false)',
        '',
        '  if (dismissed) return null',
        '',
        '  return (',
        '    <Alert',
        '      variant="success"',
        '      title={"Say \\"hi\\""}',
        '      closable',
        '      truncate={false}',
        '      icon={<AiOutlineInfoCircle />}',
        '      onClose={() => setDismissed(true)}',
        '    />',
        '  )',
        '}',
        '',
      ].join('\n')
    )
  })

  it('drops mapped values set to null and skips functions without a handler', () => {
    const code = buildPlaygroundCode({
      component: 'Alert',
      args: { icon: 'none', onClose: () => undefined },
      argTypes,
      code: { props: { icon: { none: null } } },
    })
    expect(code).toContain('<Alert />')
  })
})

describe('summarizePayload', () => {
  it('describes events, values and empty calls', () => {
    expect(summarizePayload([])).toBe('no arguments')
    expect(summarizePayload([{ type: 'click', target: {} }, 3])).toBe(
      'Event click, 3'
    )
    expect(summarizePayload(['a'.repeat(200)], 10)).toHaveLength(10)
  })
})
