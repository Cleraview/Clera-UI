import {
  buildPlaygroundCode,
  isActionArg,
  isDefaultValue,
  mergeImports,
  parseDefault,
  resolveControl,
  splitDescription,
  summarizePayload,
} from '@/utils/playground/playground'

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

  it('parses object and array summaries into values', () => {
    expect(parseDefault('{}')).toEqual({})
    expect(parseDefault('[1, 2]')).toEqual([1, 2])
    expect(parseDefault('{ a: 1 }')).toBe('{ a: 1 }')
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

  it('removes tags hidden inside other tags', () => {
    expect(splitDescription('Safe <scr<script>ipt>text.').full).toBe(
      'Safe text.'
    )
  })

  it('keeps escaped angle brackets as plain text', () => {
    expect(splitDescription('Wraps &lt;Button&gt; children.').full).toBe(
      'Wraps <Button> children.'
    )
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

  it('folds type-only names into a value import or keeps a type import', () => {
    expect(
      mergeImports([
        "import type { FC } from 'react'",
        "import { useState } from 'react'",
        "import type { DropdownItemDef } from '@clera/ui'",
      ])
    ).toEqual([
      "import { type FC, useState } from 'react'",
      "import type { DropdownItemDef } from '@clera/ui'",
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
        "import type { FC } from 'react'",
        "import { Alert } from '@clera/ui'",
        '',
        'export const AlertExample: FC = () => {',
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
        "import { type FC, useState } from 'react'",
        "import { Alert } from '@clera/ui'",
        "import { AiOutlineInfoCircle } from 'react-icons/ai'",
        '',
        'export const AlertExample: FC = () => {',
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

  it('writes text children between tags and escapes JSX characters', () => {
    expect(
      buildPlaygroundCode({
        component: 'Button',
        args: { children: 'Save' },
        argTypes: { children: {} },
      })
    ).toContain(['    <Button>', '      Save', '    </Button>'].join('\n'))
    expect(
      buildPlaygroundCode({
        component: 'Badge',
        args: { children: 'a < b', variant: 'info' },
        argTypes: { children: {}, variant: {} },
      })
    ).toContain(
      [
        '    <Badge',
        '      variant="info"',
        '    >',
        '      {"a < b"}',
        '    </Badge>',
      ].join('\n')
    )
  })

  it('binds state, fills hook placeholders, wraps and skips story-only args', () => {
    const code = buildPlaygroundCode({
      component: 'Dialog',
      args: { open: true, title: 'Hi', triggerLabel: 'Open' },
      argTypes: {
        open: { table: { defaultValue: { summary: 'false' } } },
        title: {},
        triggerLabel: {},
        onOpenChange: { action: 'openChanged' },
      },
      code: {
        imports: ["import { Button } from '@clera/ui'"],
        bind: { open: 'open' },
        skip: ['triggerLabel'],
        children: ['<p>Body</p>'],
        wrap: {
          before: [
            '<>',
            '  <Button onClick={() => setOpen(true)}>Open</Button>',
          ],
          after: ['</>'],
        },
      },
      actions: {
        onOpenChange: {
          handler: 'setOpen',
          hooks: ['const [open, setOpen] = useState({{open}})'],
          imports: ["import { useState } from 'react'"],
        },
      },
    })
    expect(code).toBe(
      [
        "import { type FC, useState } from 'react'",
        "import { Button, Dialog } from '@clera/ui'",
        '',
        'export const DialogExample: FC = () => {',
        '  const [open, setOpen] = useState(true)',
        '',
        '  return (',
        '    <>',
        '      <Button onClick={() => setOpen(true)}>Open</Button>',
        '      <Dialog',
        '        open={open}',
        '        title="Hi"',
        '        onOpenChange={setOpen}',
        '      >',
        '        <p>Body</p>',
        '      </Dialog>',
        '    </>',
        '  )',
        '}',
        '',
      ].join('\n')
    )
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

describe('buildPlaygroundCode objects and mapped children', () => {
  it('prints objects as JS literals and mapped children as JSX', () => {
    const code = buildPlaygroundCode({
      component: 'Breadcrumb',
      args: {
        items: [
          { label: 'a, b', href: '#a', onClick: () => undefined },
          { 'data-x': 1 },
        ],
        children: 'card',
      },
      argTypes: { items: {}, children: {} },
      code: { props: { children: { card: { jsx: '<div>\n  Card\n</div>' } } } },
    })
    expect(code).toContain(
      `items={[{ label: 'a, b', href: '#a' }, { "data-x": 1 }]}`
    )
    expect(code).toContain(
      [
        '    >',
        '      <div>',
        '        Card',
        '      </div>',
        '    </Breadcrumb>',
      ].join('\n')
    )
  })
})

describe('buildPlaygroundCode action binds', () => {
  const input = (onRetry: string) => ({
    component: 'Attachment',
    args: { status: 'error', onRetry },
    argTypes: { status: {}, onRetry: {} },
    code: { props: { onRetry: { on: { jsx: '() => {}' }, off: null } } },
    actions: {
      onRetry: {
        handler: "() => setStatus('uploading')",
        hooks: ['const [status, setStatus] = useState({{status}})'],
        bind: { status: 'status' },
      },
    },
  })

  it('binds state only while the action is on', () => {
    const on = buildPlaygroundCode(input('on'))
    expect(on).toContain("const [status, setStatus] = useState('error')")
    expect(on).toContain('status={status}')
    expect(on).toContain("onRetry={() => setStatus('uploading')}")
    const off = buildPlaygroundCode(input('off'))
    expect(off).toContain('status="error"')
    expect(off).not.toContain('onRetry')
    expect(off).not.toContain('useState')
  })
})

it('uses a code template when one is given', () => {
  expect(
    buildPlaygroundCode({
      component: 'Toast',
      args: { title: 'Saved' },
      argTypes: {},
      code: { template: args => `toast('${String(args.title)}')` },
    })
  ).toBe("toast('Saved')")
})

it('folds dotted deep-control args into one object prop', () => {
  const code = buildPlaygroundCode({
    component: 'Card',
    args: { 'badge.label': 'Agile', 'badge.size': 'sm', 'badge.spacing': 'md' },
    argTypes: {
      'badge.spacing': { table: { defaultValue: { summary: 'md' } } },
    },
  })
  expect(code).toContain("badge={{ label: 'Agile', size: 'sm' }}")
})

it('keeps repeated lines inside one hook block and drops duplicate blocks', () => {
  const code = buildPlaygroundCode({
    component: 'Dropdown',
    args: { onSelect: 'x', onOpen: 'y' },
    argTypes: {},
    code: { hooks: ['const items = [', "  'a',", "  'a',", ']'] },
    actions: {
      onSelect: {
        handler: 'h',
        hooks: ['const [open, setOpen] = useState(false)'],
      },
      onOpen: {
        handler: 'h',
        hooks: ['const [open, setOpen] = useState(false)'],
      },
    },
  })
  expect(code.match(/ {2}'a',/g)).toHaveLength(2)
  expect(code.match(/useState\(false\)/g)).toHaveLength(1)
})

it('resolves story mappings to primitives and drops unmapped elements', () => {
  const code = buildPlaygroundCode({
    component: 'Bubble',
    args: { separator: 'text', avatar: 'avatar', active: 'on', tail: 'none' },
    argTypes: {
      separator: { mapping: { text: '/' } },
      avatar: { mapping: { avatar: { type: 'span', props: {} } } },
      active: { mapping: { on: true } },
      tail: { mapping: { none: undefined } },
    },
  })
  expect(code).toContain('separator="/"')
  expect(code).toContain('      active\n')
  expect(code).not.toContain('avatar')
  expect(code).not.toContain('tail')
})

it('treats arrays matching the documented default as default', () => {
  const argType = {
    table: { defaultValue: { summary: "['hover', 'longpress']" } },
  }
  expect(isDefaultValue(['hover', 'longpress'], argType)).toBe(true)
  expect(isDefaultValue(['hover'], argType)).toBe(false)
})

it('breaks long lists into one entry per line', () => {
  const code = buildPlaygroundCode({
    component: 'Breadcrumb',
    args: {
      items: [
        { label: 'Home', href: '#home', onClick: () => undefined },
        { label: 'Projects', href: '#projects' },
        { label: 'Members' },
      ],
    },
    argTypes: {},
  })
  expect(code).toContain(
    [
      '      items={[',
      "        { label: 'Home', href: '#home' },",
      "        { label: 'Projects', href: '#projects' },",
      "        { label: 'Members' },",
      '      ]}',
    ].join('\n')
  )
})

it('prints component references and drops handlers and JSX in hooks', () => {
  const FaUser = () => null
  const code = buildPlaygroundCode({
    component: 'Dropdown',
    args: {
      items: [
        { label: 'Profile', icon: FaUser, onClick: () => undefined },
        { label: 'Badge', icon: { $$typeof: Symbol.for('react.element') } },
        'Log out',
      ],
    },
    argTypes: {},
    code: { hooks: ['const items = {{items}}'], bind: { items: 'items' } },
  })
  expect(code).toContain(
    [
      '  const items = [',
      "    { label: 'Profile', icon: FaUser },",
      "    { label: 'Badge' },",
      "    'Log out',",
      '  ]',
    ].join('\n')
  )
})
