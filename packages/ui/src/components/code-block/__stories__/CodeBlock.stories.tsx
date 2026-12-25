import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { action } from 'storybook/actions'
import { MdTerminal } from 'react-icons/md'
import {
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTypescript,
} from 'react-icons/si'
import { CodeBlock, type CodeBlockProps } from '..'
import {
  frameworkItems,
  highlightCode,
  installItems,
  longCode,
  messageCode,
} from './codeBlockSamples'

const callback = (name: string) => ({
  options: ['off', 'on'],
  mapping: { off: undefined, on: action(name) },
  control: { type: 'inline-radio' as const },
})

const frameworkIcons = {
  react: <SiReact />,
  next: <SiNextdotjs />,
  js: <SiJavascript />,
  ts: <SiTypescript />,
}

const frameworkItemsWithIcons = frameworkItems.map(item => ({
  ...item,
  icon: frameworkIcons[item.value as keyof typeof frameworkIcons],
}))

const meta: Meta<typeof CodeBlock> = {
  title: 'Components/Code Block',
  tags: ['category:content-and-media'],
  component: CodeBlock,
  parameters: {
    related: [
      {
        title: 'Hooks/Clipboard/useCopyToClipboard',
        text: 'To copy any other text, use {useCopyToClipboard}.',
      },
    ],
    layout: 'padded',
    playground: {
      fields: {
        items: {
          code: { kind: 'multiline' },
          language: {
            options: ['tsx', 'ts', 'jsx', 'js', 'json', 'css', 'html', 'bash'],
          },
          $template: {
            label: 'App.tsx',
            language: 'tsx',
            code: 'export const App = () => null',
          },
        },
      },
      code: {
        props: {
          icon: {
            none: null,
            terminal: {
              jsx: '<MdTerminal />',
              imports: ["import { MdTerminal } from 'react-icons/md'"],
            },
          },
          classNames: {
            default: null,
            custom: {
              jsx: "{ root: 'border-ds-selected', header: 'bg-ds-elevation-surface', lineNumber: 'text-ds-code-comment' }",
            },
          },
          onCopy: {
            off: null,
            on: { jsx: "code => console.log('Copied', code)" },
          },
          onValueChange: {
            off: null,
            on: { jsx: "value => console.log('Selected', value)" },
          },
        },
      },
    },
  },
  args: {
    code: messageCode,
    language: 'tsx',
    lineNumbers: true,
    startLineNumber: 1,
    wrap: false,
    dedent: true,
    copyable: true,
    copyLabel: 'Copy code',
    copiedLabel: 'Copied!',
    collapsible: false,
    collapsedHeight: 230,
    expandLabel: 'Show more',
    collapseLabel: 'Show less',
    tabsLabel: 'Code examples',
    onCopy: 'off' as unknown as CodeBlockProps['onCopy'],
    onValueChange: 'off' as unknown as CodeBlockProps['onValueChange'],
  },
  argTypes: {
    code: {
      control: 'text',
      description:
        'The code to show when there is only one block. Use `items` for tabs.',
      table: { type: { summary: 'string' } },
    },
    language: {
      control: 'select',
      options: ['tsx', 'jsx', 'ts', 'js', 'json', 'css', 'html', 'bash'],
      description:
        'The language used to color the code. Items without their own `language` use it too. Shell and other languages without a grammar show as plain text.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'tsx'" },
      },
    },
    items: {
      control: 'object',
      description:
        'One tab per item. Each has `code` and can set `label`, `value`, `language`, `icon` and `filename`. With more than one item the header shows tabs.',
      table: { type: { summary: 'CodeBlockItem[]' } },
    },
    value: {
      control: false,
      description:
        'The `value` of the tab on screen. Pair it with `onValueChange` to keep several blocks on the same tab.',
      table: { type: { summary: 'string' } },
    },
    defaultValue: {
      control: 'text',
      description: 'The tab to start on when you do not control `value`.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'the first item' },
      },
    },
    onValueChange: {
      ...callback('onValueChange'),
      description: 'Called with the `value` of the tab someone picks.',
      table: { type: { summary: '(value: string) => void' } },
    },
    title: {
      control: 'text',
      description:
        'Text in the header, like a file name. Without it a single block shows its `filename` or its language.',
      table: { type: { summary: 'ReactNode' } },
    },
    icon: {
      control: { type: 'inline-radio' },
      options: ['none', 'terminal'],
      mapping: { none: undefined, terminal: <MdTerminal /> },
      description: 'An icon at the start of the header.',
      table: { type: { summary: 'ReactNode' } },
    },
    lineNumbers: {
      control: 'boolean',
      description:
        'Shows a number before each line. Numbers are never copied with the code.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    startLineNumber: {
      control: { type: 'number', min: 1 },
      description:
        'The number of the first line, for a snippet from the middle of a file.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '1' } },
    },
    highlightLines: {
      control: 'object',
      description:
        'Line numbers to draw attention to, counted from `startLineNumber`.',
      table: { type: { summary: 'number[]' } },
    },
    wrap: {
      control: 'boolean',
      description:
        'Wraps long lines instead of scrolling sideways. Good for prose like shell output.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    dedent: {
      control: 'boolean',
      description:
        'Removes the indent every line shares and the blank lines around the code, so you can indent template strings with the rest of your file.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    copyable: {
      control: 'boolean',
      description: 'Shows the copy button.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    copyLabel: {
      control: 'text',
      description: 'The text of the copy button.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Copy code'" },
      },
    },
    copiedLabel: {
      control: 'text',
      description:
        'The text shown for two seconds after copying. Screen readers announce it too.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Copied!'" },
      },
    },
    onCopy: {
      ...callback('onCopy'),
      description:
        'Called after the code is copied, with the code and the `value` of its tab.',
      table: { type: { summary: '(code: string, value: string) => void' } },
    },
    collapsible: {
      control: 'boolean',
      description:
        'Cuts long code to `collapsedHeight` with a button to show the rest.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    collapsedHeight: {
      control: { type: 'number', min: 80, step: 10 },
      description: 'The height in pixels of collapsed code.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '230' } },
    },
    expandLabel: {
      control: 'text',
      description: 'The text of the button that shows all the code.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Show more'" },
      },
    },
    collapseLabel: {
      control: 'text',
      description: 'The text of the button that collapses the code again.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Show less'" },
      },
    },
    tabsLabel: {
      control: 'text',
      description: 'The accessible name of the tab list.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Code examples'" },
      },
    },
    className: {
      control: 'text',
      description: 'Classes for the outer frame.',
      table: { type: { summary: 'string' } },
    },
    classNames: {
      control: { type: 'inline-radio' },
      options: ['default', 'custom'],
      mapping: {
        default: undefined,
        custom: {
          root: 'border-ds-selected',
          header: 'bg-ds-elevation-surface',
          lineNumber: 'text-ds-code-comment',
        },
      },
      description:
        'Classes for each part: `root`, `header`, `title`, `tabs`, `tab`, `copy`, `body`, `pre`, `line`, `lineNumber` and `toggle`.',
      table: { type: { summary: 'CodeBlockClassNames' } },
    },
  },
}

export default meta

type Story = StoryObj<typeof CodeBlock>

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A single block shows its language in the header, numbers each line and has a copy button.',
      },
    },
  },
}

export const Tabs: Story = {
  args: {
    code: undefined,
    items: frameworkItemsWithIcons,
    defaultValue: 'react',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pass `items` to show the same idea in several languages or frameworks. Each tab has its own label, icon, language and file name.',
      },
    },
  },
}

export const InstallCommands: Story = {
  args: {
    code: undefined,
    items: installItems,
    icon: <MdTerminal />,
    lineNumbers: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Commands for each package manager. Line numbers are off because each command is a single line.',
      },
    },
  },
}

export const HighlightLines: Story = {
  args: {
    code: highlightCode,
    title: 'ReactionMessage.tsx',
    highlightLines: [5, 8],
  },
  parameters: {
    docs: {
      description: {
        story: 'Draw attention to the lines that matter with `highlightLines`.',
      },
    },
  },
}

export const Collapsible: Story = {
  args: {
    code: longCode,
    title: 'Conversation.tsx',
    collapsible: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Long code starts cut to `collapsedHeight` with a button to show the rest. Short code is never cut.',
      },
    },
  },
}

const SyncedTabs = (args: CodeBlockProps) => {
  const [manager, setManager] = useState('pnpm')

  return (
    <div className="flex flex-col gap-space-md">
      <CodeBlock
        {...args}
        items={installItems}
        value={manager}
        onValueChange={setManager}
      />
      <CodeBlock
        {...args}
        items={[
          { label: 'pnpm', language: 'bash', code: 'pnpm dev' },
          { label: 'npm', language: 'bash', code: 'npm run dev' },
          { label: 'yarn', language: 'bash', code: 'yarn dev' },
          { label: 'bun', language: 'bash', code: 'bun dev' },
        ]}
        value={manager}
        onValueChange={setManager}
      />
    </div>
  )
}

export const Controlled: Story = {
  args: { code: undefined, lineNumbers: false, icon: <MdTerminal /> },
  render: args => <SyncedTabs {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'Keep the tab in your own state to move several blocks together. Picking yarn in one block switches the other too.',
      },
    },
  },
}
