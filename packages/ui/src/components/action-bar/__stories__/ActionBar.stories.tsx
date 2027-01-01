import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  RiDeleteBinLine,
  RiDownloadLine,
  RiPushpinLine,
  RiShareLine,
} from 'react-icons/ri'
import {
  INVOICE_ACTIONS,
  InvoiceList,
  PageFrame,
  PHOTO_ACTIONS,
  PhotoGrid,
} from './actionBarExamples'
import { ActionBar } from '@/components/action-bar'
import type {
  ActionBarAction,
  ActionBarSlot,
  ActionBarWithActionsProps,
} from '@/components/action-bar'
import { AlertDialog } from '@/components/alert-dialog'
import { INVOICES, PHOTOS } from './exampleData'
import { useSelection } from './useSelection'

const SLOTS: ActionBarSlot[] = [
  'position',
  'selection',
  'count',
  'selectAll',
  'clear',
  'actions',
  'action',
  'icon',
  'label',
  'separator',
  'menu',
]

const INVOICE_IDS = INVOICES.map(invoice => invoice.id)
const PHOTO_IDS = PHOTOS.map(photo => photo.id)
const BUSY_TIME = 2000

const meta: Meta<ActionBarWithActionsProps> = {
  title: 'Components/Action Bar',
  component: ActionBar,
  parameters: {
    related: [
      {
        title: 'Components/Toolbar',
        text: 'For tools that are always on screen, use a {toolbar}.',
      },
      {
        title: 'Components/Affix',
        text: 'To keep your own content in view while the page scrolls, use an {affix}.',
      },
      {
        title: 'Components/Message/Toast',
        text: 'To confirm that an action worked, use a {toast}.',
      },
    ],
    layout: 'centered',
    playground: {
      fields: {
        classNames: { $keys: { options: SLOTS, strict: true } },
      },
      code: {
        props: {
          actions: {
            invoices: {
              jsx: `[
                { label: 'Download', icon: <RiDownloadLine />, onSelect: () => {} },
                { label: 'More actions', items: ['Mark as sent', 'Mark as overdue'] },
                { type: 'separator' },
                { label: 'Delete', icon: <RiDeleteBinLine />, tone: 'destructive', onSelect: () => {} },
              ]`,
              imports: [
                "import { RiDeleteBinLine, RiDownloadLine } from 'react-icons/ri'",
              ],
            },
            photos: {
              jsx: `[
                { label: 'Move', icon: <RiFolderLine />, onSelect: () => {} },
                { type: 'separator' },
                { label: 'Delete', icon: <RiDeleteBinLine />, tone: 'destructive', onSelect: () => {} },
              ]`,
              imports: [
                "import { RiDeleteBinLine, RiFolderLine } from 'react-icons/ri'",
              ],
            },
          },
          onClear: { on: { jsx: '() => {}' } },
          onSelectAll: { on: { jsx: '() => {}' } },
        },
      },
    },
  },
  tags: ['dev', 'category:forms-and-inputs'],
  args: {
    count: 2,
    total: 24,
    actions: 'invoices' as never,
    placement: 'inline',
    variant: 'surface',
  },
  argTypes: {
    count: {
      control: { type: 'number', min: 0 },
      description:
        'How many things are selected. The bar shows from 1 and slides away at 0.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: 'required' },
      },
    },
    total: {
      control: { type: 'number', min: 0 },
      description:
        'How many things can be selected. It shows in the select all button, which goes away once `count` reaches it.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: 'undefined' },
      },
    },
    onClear: {
      action: 'cleared',
      description:
        'Clears your selection. It runs for the close button and for the Escape key.',
      table: {
        type: { summary: '() => void' },
        defaultValue: { summary: 'required' },
      },
    },
    onSelectAll: {
      action: 'selected all',
      description: 'Selects everything. Pass it to show the select all button.',
      table: {
        type: { summary: '() => void' },
        defaultValue: { summary: 'undefined' },
      },
    },
    actions: {
      control: { type: 'select' },
      options: ['invoices', 'photos'],
      mapping: { invoices: INVOICE_ACTIONS, photos: PHOTO_ACTIONS },
      labels: { invoices: 'Invoice actions', photos: 'Photo actions' },
      description:
        'The buttons, menus and separators to show. Give an action `items` to make it a menu.',
      table: {
        type: { summary: 'ActionBarAction[]' },
        defaultValue: { summary: 'required without children' },
      },
    },
    children: {
      control: false,
      description:
        'Your own content in place of `actions`, built from `ActionBar.Button`, `ActionBar.Menu` and `ActionBar.Separator`. Use one or the other.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    placement: {
      control: { type: 'inline-radio' },
      options: ['floating', 'container', 'inline'],
      description:
        '`floating` stays at the bottom of the screen. `container` stays at the bottom of the closest parent with `relative`. `inline` sits where you put it.',
      table: {
        type: { summary: "'floating' | 'container' | 'inline'" },
        defaultValue: { summary: 'floating' },
      },
    },
    variant: {
      control: { type: 'inline-radio' },
      options: ['surface', 'inverse'],
      description:
        '`surface` matches the page. `inverse` is dark on a light page and light on a dark one, so it stands out more.',
      table: {
        type: { summary: "'surface' | 'inverse'" },
        defaultValue: { summary: 'surface' },
      },
    },
    busy: {
      control: 'boolean',
      description:
        'Blocks every button and the Escape key while something runs. An action with `loading` does this for you.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    clearOnEscape: {
      control: 'boolean',
      description:
        'Clears the selection with the Escape key. The key still works as usual in text fields, menus and dialogs.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    label: {
      control: 'text',
      description: 'Names the bar for screen readers.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Actions for the selection' },
      },
    },
    countLabel: {
      control: false,
      description:
        'Writes the text for the count. Screen readers hear the same text when it changes.',
      table: {
        type: { summary: '(count: number, total?: number) => string' },
        defaultValue: { summary: "'2 selected' or 'All 24 selected'" },
      },
    },
    selectAllLabel: {
      control: false,
      description: 'Writes the text of the select all button.',
      table: {
        type: { summary: '(total?: number) => string' },
        defaultValue: { summary: "'Select all 24'" },
      },
    },
    clearLabel: {
      control: 'text',
      description: 'Names the close button.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Clear selection' },
      },
    },
    classNames: {
      control: 'object',
      description:
        'Extra classes for each part: `position`, `selection`, `count`, `selectAll`, `clear`, `actions`, `action`, `icon`, `label`, `separator` and `menu`. For one action only, use its own `className`.',
      table: {
        type: { summary: 'Partial<Record<ActionBarSlot, string>>' },
        defaultValue: { summary: '{}' },
      },
    },
    className: {
      control: 'text',
      description: 'Extra classes for the bar itself.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
}
export default meta

type Story = StoryObj<ActionBarWithActionsProps>

const story = (text: string) => ({
  docs: { description: { story: text } },
})

export const Default: Story = {
  decorators: [
    Story => (
      <div className="flex w-[min(720px,calc(100vw-4rem))] justify-center">
        <Story />
      </div>
    ),
  ],
  args: { classNames: { position: 'justify-center' } },
}

export const InvoiceSelection: Story = {
  parameters: {
    ...story(
      'Select a few invoices and the bar slides up. Clear them with the close button or the Escape key.'
    ),
    controls: { disable: true },
  },
  render: () => {
    const { selected, toggle, clear, selectAll } = useSelection(INVOICE_IDS, [
      'INV-0232',
    ])
    return (
      <PageFrame>
        <InvoiceList selected={selected} onToggle={toggle} />
        <ActionBar
          count={selected.length}
          total={INVOICES.length}
          onClear={clear}
          onSelectAll={selectAll}
          actions={INVOICE_ACTIONS}
        />
      </PageFrame>
    )
  },
}

export const InsideContainer: Story = {
  parameters: {
    ...story(
      'With `container` the bar stays at the bottom of its parent and not of the whole screen.'
    ),
    controls: { disable: true },
  },
  render: () => {
    const { selected, toggle, clear } = useSelection(PHOTO_IDS, [
      'Snowy mountains',
      'Waterfall',
    ])
    return (
      <PageFrame>
        <PhotoGrid selected={selected} onToggle={toggle} />
        <ActionBar
          placement="container"
          count={selected.length}
          onClear={clear}
          actions={PHOTO_ACTIONS}
        />
      </PageFrame>
    )
  },
}

export const Inverse: Story = {
  parameters: story(
    'The opposite of the page color, for busy pages where the default bar gets lost.'
  ),
  decorators: Default.decorators,
  args: {
    variant: 'inverse',
    classNames: { position: 'justify-center' },
  },
}

export const Busy: Story = {
  parameters: {
    ...story(
      'Press Download. It shows a spinner and the rest waits until it is done.'
    ),
    controls: { disable: true },
    chromatic: { disableSnapshot: true },
  },
  decorators: Default.decorators,
  render: () => {
    const [isDownloading, setIsDownloading] = useState(false)
    const download = () => {
      setIsDownloading(true)
      setTimeout(() => setIsDownloading(false), BUSY_TIME)
    }
    const actions: ActionBarAction[] = [
      {
        label: 'Download',
        icon: <RiDownloadLine />,
        loading: isDownloading,
        onSelect: download,
      },
      { label: 'Share', icon: <RiShareLine />, onSelect: () => {} },
    ]
    return (
      <ActionBar
        placement="inline"
        count={3}
        onClear={() => {}}
        actions={actions}
        classNames={{ position: 'justify-center' }}
      />
    )
  },
}

export const IconOnly: Story = {
  parameters: story(
    'Set `hideLabel` on an action to show only its icon. The label becomes its tooltip and its name for screen readers.'
  ),
  decorators: Default.decorators,
  args: {
    classNames: { position: 'justify-center' },
    actions: [
      {
        label: 'Pin',
        icon: <RiPushpinLine />,
        hideLabel: true,
        onSelect: () => {},
      },
      {
        label: 'Share',
        icon: <RiShareLine />,
        hideLabel: true,
        onSelect: () => {},
      },
      {
        label: 'Download',
        icon: <RiDownloadLine />,
        hideLabel: true,
        onSelect: () => {},
      },
    ],
  },
}

export const ConfirmDelete: Story = {
  parameters: {
    ...story(
      'Pass children when an action needs your own component around it, like a dialog that asks first.'
    ),
    controls: { disable: true },
  },
  render: () => {
    const [invoices, setInvoices] = useState(INVOICES)
    const { selected, toggle, clear } = useSelection(INVOICE_IDS, ['INV-0232'])
    const remove = () => {
      setInvoices(current =>
        current.filter(invoice => !selected.includes(invoice.id))
      )
      clear()
    }
    return (
      <PageFrame className="min-h-60">
        <InvoiceList
          invoices={invoices}
          selected={selected}
          onToggle={toggle}
        />
        <ActionBar count={selected.length} onClear={clear}>
          <ActionBar.Button label="Download" icon={<RiDownloadLine />} />
          <ActionBar.Separator />
          <AlertDialog
            title="Delete the selected invoices?"
            message="You cannot bring them back."
            okText="Delete"
            onOk={remove}
            trigger={
              <ActionBar.Button
                label="Delete"
                icon={<RiDeleteBinLine />}
                tone="destructive"
              />
            }
          />
        </ActionBar>
      </PageFrame>
    )
  },
}

export const SmallScreen: Story = {
  parameters: story(
    'In a narrow space the labels turn into icons, the buttons grow to 44 pixels and the actions can move to a second row.'
  ),
  decorators: [
    Story => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
}

export const CustomStyle: Story = {
  parameters: story(
    'Every part takes your own classes. One action can also have its own `className`.'
  ),
  decorators: Default.decorators,
  args: {
    className: 'rounded-[27px] border-ds-info bg-ds-info text-ds-default',
    classNames: {
      position: 'justify-center',
      count:
        'flex h-8 items-center rounded-full bg-ds-info-bold px-3 text-ds-inverse @max-xl:h-11',
      action: 'rounded-full text-ds-default hover:bg-ds-info-hovered',
      clear: 'rounded-full text-ds-default hover:bg-ds-info-hovered',
      selectAll: 'rounded-full text-ds-default hover:bg-ds-info-hovered',
      separator: 'bg-ds-info-bold',
    },
  },
}
