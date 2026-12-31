import { cva } from 'class-variance-authority'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'

const headerButton = `flex shrink-0 cursor-pointer items-center gap-space-xs rounded-md border border-transparent px-space-sm py-space-xs text-ds-label-md font-semibold text-ds-default transition-colors duration-(--duration-ds-fast) hover:bg-ds-neutral-hovered motion-reduce:transition-none ${focusRing}`

export const styles = {
  root: 'w-full overflow-hidden rounded-lg border border-ds-default bg-ds-elevation-surface-sunken text-ds-code',
  header:
    'flex items-center justify-between gap-space-sm border-b border-ds-default px-space-sm py-space-xs',
  start: 'flex min-w-0 items-center gap-space-xs',
  icon: 'flex shrink-0 items-center text-ds-subtle [&>svg]:size-4',
  title: 'truncate px-space-xs text-ds-label-md font-semibold text-ds-default',
  tabs: 'ds-scrollbar-thin flex min-w-0 items-center gap-space-xs overflow-x-auto',
  tab: cva(headerButton, {
    variants: {
      active: {
        true: 'border-ds-default bg-ds-elevation-surface',
        false: 'text-ds-subtle hover:text-ds-default',
      },
    },
  }),
  tabIcon: 'flex shrink-0 items-center [&>svg]:size-4',
  copy: headerButton,
  copyIcon: cva('size-4 shrink-0', {
    variants: {
      copied: { true: 'text-ds-success', false: '' },
    },
  }),
  body: cva('relative', {
    variants: {
      collapsed: { true: 'overflow-hidden', false: '' },
    },
  }),
  fade: 'pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-(--background-color-ds-elevation-surface-sunken) to-transparent',
  pre: cva(
    'ds-scrollbar-thin m-0 overflow-x-auto bg-transparent py-space-sm font-mono text-mono leading-5 text-ds-code',
    {
      variants: {
        wrap: {
          true: 'whitespace-pre-wrap break-words',
          false: 'whitespace-pre',
        },
      },
    }
  ),
  code: 'block min-w-max bg-transparent p-0 font-mono',
  line: cva('flex px-space-md', {
    variants: {
      highlighted: {
        true: 'bg-ds-code-line-highlight',
        false: '',
      },
      wrap: { true: 'min-w-0', false: '' },
    },
  }),
  lineNumber:
    'me-space-md inline-block shrink-0 select-none text-end text-ds-code-line-number tabular-nums',
  lineContent: 'min-w-0 flex-1',
  toggle: `flex w-full cursor-pointer items-center justify-center gap-space-xs border-t border-ds-default py-space-xs text-ds-label-md font-semibold text-ds-default transition-colors duration-(--duration-ds-fast) hover:bg-ds-neutral-hovered motion-reduce:transition-none ${focusRing}`,
}

export const tokenTones = {
  plain: 'text-ds-code',
  keyword: 'text-ds-code-keyword',
  string: 'text-ds-code-string',
  component: 'text-ds-code-component',
  function: 'text-ds-code-function',
  property: 'text-ds-code-property',
  tag: 'text-ds-code-tag',
  boolean: 'text-ds-code-boolean',
  number: 'text-ds-code-number',
  punctuation: 'text-ds-code-punctuation',
  comment: 'text-ds-code-comment italic',
} as const

export type CodeTokenTone = keyof typeof tokenTones

const rules: [string[], CodeTokenTone][] = [
  [['comment'], 'comment'],
  [['prolog'], 'comment'],
  [['doctype'], 'comment'],
  [['script-punctuation'], 'punctuation'],
  [['tag', 'attr-value', 'punctuation', 'attr-equals'], 'punctuation'],
  [['tag', 'script', 'language-javascript'], 'property'],
  [['tag', 'attr-value', 'punctuation'], 'punctuation'],
  [['function-variable', 'function', 'maybe-class-name'], 'component'],
  [['tag', 'class-name'], 'component'],
  [['tag', 'attr-name'], 'property'],
  [['tag', 'attr-value'], 'string'],
  [['tag', 'punctuation'], 'punctuation'],
  [['literal-property', 'property'], 'property'],
  [['imports', 'punctuation'], 'punctuation'],
  [['imports', 'maybe-class-name'], 'component'],
  [['function-variable', 'function'], 'function'],
  [['number'], 'number'],
  [['boolean'], 'boolean'],
  [['tag'], 'tag'],
  [['function'], 'function'],
  [['maybe-class-name'], 'component'],
  [['string'], 'string'],
  [['template-string'], 'string'],
  [['keyword'], 'keyword'],
  [['punctuation'], 'punctuation'],
  [['operator'], 'punctuation'],
]

export const toneOf = (types: string[]): CodeTokenTone => {
  const set = new Set(types)
  if (set.has('interpolation')) set.delete('template-string')
  const match = rules.find(([required]) => required.every(t => set.has(t)))
  return match ? match[1] : 'plain'
}
