import { useCallback, useEffect, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FiFilePlus, FiHardDrive, FiImage, FiPaperclip } from 'react-icons/fi'
import { SiDropbox, SiGoogledrive } from 'react-icons/si'
import { Attachment, AttachmentGroup } from '@/components/attachment'
import { Button } from '@/components/button'
import Dialog from '@/components/dialog'
import { Dropdown } from '@/components/dropdown-menu'
import { useFilePicker } from '@/hooks/use-file-picker'
import type { UploadSource, UploadSourceContext, UploadTitleContext } from '..'
import {
  Upload,
  type UploadItem,
  type UploadProps,
  type UploadRejection,
} from '..'

const MB = 1024 * 1024

const noop = () => undefined

const ON = 'on' as never

const handlerControl = {
  control: { type: 'inline-radio' as const },
  options: ['on', 'off'],
  mapping: { on: noop, off: undefined },
}

const confirmControl = (custom: Record<string, string>) => ({
  control: { type: 'inline-radio' as const },
  options: ['off', 'default', 'custom', 'per file'],
  mapping: {
    off: false,
    default: true,
    custom,
    'per file': (item: UploadItem) => ({
      ...custom,
      message: `${item.name}: ${custom.message}`,
    }),
  },
})

const titleWithBrowse = ({ browse }: UploadTitleContext) => (
  <>Drop your design files or {browse}</>
)

const brandClassNames = {
  dropzone:
    'border-ds-brand bg-ds-elevation-surface-sunken data-dragging:bg-ds-success',
  icon: 'bg-ds-primary text-ds-brand',
  title: 'text-ds-brand',
  description: 'text-ds-subtlest',
  browse: 'text-ds-brand underline',
}

const fakeProviderFiles = (provider: string) => [
  new File(['x'.repeat(2048)], `${provider}-report.pdf`, {
    type: 'application/pdf',
  }),
  new File(['x'.repeat(4096)], `${provider}-cover.png`, { type: 'image/png' }),
]

const providerSource =
  (provider: string) =>
  ({ addFiles }: UploadSourceContext) =>
    setTimeout(() => addFiles(fakeProviderFiles(provider)), 400)

const cloudSources: UploadSource[] = [
  {
    id: 'drive',
    label: 'Google Drive',
    icon: <SiGoogledrive />,
    onSelect: providerSource('drive'),
  },
  {
    id: 'dropbox',
    label: 'Dropbox',
    icon: <SiDropbox />,
    onSelect: providerSource('dropbox'),
  },
]

const meta: Meta<typeof Upload> = {
  title: 'UI/Upload',
  component: Upload,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story, { parameters }) =>
      parameters.freeWidth ? (
        <Story />
      ) : (
        <div className="w-[28rem]">
          <Story />
        </div>
      ),
  ],
  tags: ['dev'],
  argTypes: {
    accept: {
      control: 'text',
      description:
        'Allowed file types, the same as the native `accept` attribute. Supports extensions (`.pdf`), wildcards (`image/*`) and exact MIME types.',
      table: {
        type: { summary: 'string' },
      },
    },
    multiple: {
      control: 'boolean',
      description: 'Allow more than one file at a time.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    maxSize: {
      control: 'number',
      description: 'Largest allowed file size in bytes.',
      table: {
        type: { summary: 'number' },
      },
    },
    maxFiles: {
      control: 'number',
      description:
        'Most files allowed in total, counting the current `items`. Only applies when `multiple` is on.',
      table: {
        type: { summary: 'number' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Blocks picking, dropping and the file actions.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description:
        'Size of the drop area padding and of every file. Rows scale their padding and icon area, cards change width. When `itemsPerView` is set, the file group sets the card size and `size` only sets the text of each file.',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    variant: {
      control: { type: 'select' },
      options: ['dashed', 'solid', 'ghost'],
      description:
        'Border of the drop area. `dashed` and `solid` draw an outline, `ghost` drops the outline and tints the background.',
      table: {
        type: { summary: "'dashed' | 'solid' | 'ghost'" },
        defaultValue: { summary: 'dashed' },
      },
    },
    classNames: {
      control: { type: 'select' },
      options: ['none', 'brand'],
      mapping: { none: undefined, brand: brandClassNames },
      description:
        'Extra classes for each part of the drop area: `dropzone`, `icon`, `title`, `description`, `browse` and `errors`. They merge with the defaults, so a class only replaces what it sets. The drop area carries `data-dragging` and `data-disabled`, so `data-dragging:bg-ds-success` styles the drag state.',
      table: {
        type: {
          summary:
            'Partial<Record<"dropzone" | "icon" | "title" | "description" | "browse" | "errors", string>>',
        },
      },
    },
    layout: {
      control: { type: 'select' },
      options: ['list', 'cards'],
      description:
        'Show files as a vertical `list` of rows, or as `cards` in a sideways scrolling group.',
      table: {
        type: { summary: "'list' | 'cards'" },
        defaultValue: { summary: 'list' },
      },
    },
    itemsPlacement: {
      control: { type: 'select' },
      options: ['bottom', 'top', 'start', 'end'],
      description:
        'Where the file list sits around the drop area. `start` and `end` put it beside the drop area and stack again when the container is narrower than about 30rem. The list follows the same order on the page, so keyboard order matches what people see.',
      table: {
        type: { summary: "'bottom' | 'top' | 'start' | 'end'" },
        defaultValue: { summary: 'bottom' },
      },
    },
    sources: {
      control: { type: 'select' },
      options: ['none', 'cloud'],
      mapping: { none: undefined, cloud: cloudSources },
      description:
        'Extra places to pick files from, shown as buttons under the drop area. Each `onSelect` gets `addFiles`, so files your code fetches from a provider pass the same type, size and count checks. For links that stay in the provider, add them to `items` yourself.',
      table: {
        type: {
          summary:
            '{ id: string, label: string, icon?: ReactNode, disabled?: boolean, onSelect: (context: { addFiles }) => void }[]',
        },
        defaultValue: { summary: '[]' },
      },
    },
    sourcesLabel: {
      control: 'text',
      description: 'Text in front of the source buttons.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'Or import from' },
      },
    },
    progressDisplay: {
      control: { type: 'select' },
      options: ['border', 'bar'],
      description:
        'How each file shows its upload progress. Passed to every `Attachment`.',
      table: {
        type: { summary: "'border' | 'bar'" },
        defaultValue: { summary: 'border' },
      },
    },
    orientation: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal'],
      description:
        'Direction the file group scrolls. Defaults to `vertical` for the `list` layout and `horizontal` for `cards`.',
      table: {
        type: { summary: "'vertical' | 'horizontal'" },
      },
    },
    cardOrientation: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal'],
      description:
        'Shape of each card in the `cards` layout. `vertical` puts the thumbnail on top, `horizontal` puts it on the left.',
      table: {
        type: { summary: "'vertical' | 'horizontal'" },
        defaultValue: { summary: 'vertical' },
      },
    },
    rounded: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg'],
      description:
        'Corner rounding of each file. Passed to every `Attachment`.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'lg' },
      },
    },
    navigation: {
      control: { type: 'select' },
      options: ['scroll', 'buttons'],
      description:
        'How people move through the file list. `scroll` scrolls by hand with no arrows. `buttons` shows arrows on hover and turns off scrolling by hand.',
      table: {
        type: { summary: "'scroll' | 'buttons'" },
        defaultValue: { summary: 'scroll' },
      },
    },
    itemsPerView: {
      control: { type: 'select' },
      options: ['off', 1, 1.5, 2, 2.5, 3, 3.5, 4],
      mapping: { off: undefined },
      description:
        'How many files fit the width when the group scrolls sideways. `2.5` shows two in full and half of the third. File width, height, thumbnail, icon and spinner then follow the group width, and `size` only sets the text and the drop area. Leave it off to size files with `size`.',
      table: {
        type: { summary: 'number' },
      },
    },
    listMaxHeight: {
      control: { type: 'select' },
      options: [200, 320, 480, '100%'],
      description:
        'Tallest a vertical file group grows before it scrolls. Takes px or any CSS length. Pass `100%` to fill the height of the parent.',
      table: {
        type: { summary: 'number | string' },
        defaultValue: { summary: '320' },
      },
    },
    name: {
      control: 'text',
      description: 'Name of the hidden file input, for native form posts.',
      table: {
        type: { summary: 'string' },
      },
    },
    title: {
      control: { type: 'select' },
      options: ['default', 'resume', 'with browse'],
      mapping: {
        default: undefined,
        resume: 'Upload your resume',
        'with browse': titleWithBrowse,
      },
      description:
        'Replaces the default prompt. Pass a function to get the styled `browse` text along with `multiple` and `disabled`, so custom copy can keep it.',
      table: {
        type: {
          summary:
            'ReactNode | ((context: { browse: ReactNode, multiple: boolean, disabled: boolean }) => ReactNode)',
        },
      },
    },
    description: {
      control: 'text',
      description:
        'Helper text under the prompt. Defaults to a hint built from `maxSize` and `maxFiles`.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    browseLabel: {
      control: 'text',
      description:
        'Text of the browse link in the default prompt, and of the `browse` node passed to a `title` function.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'browse' },
      },
    },
    icon: {
      control: { type: 'select' },
      options: ['cloud', 'file', 'image', 'paperclip'],
      mapping: {
        cloud: undefined,
        file: <FiFilePlus />,
        image: <FiImage />,
        paperclip: <FiPaperclip />,
      },
      description: 'Custom icon in place of the upload cloud.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    items: {
      control: 'object',
      description:
        'Files to list under the drop area. Each one renders as an `Attachment`.',
      table: {
        type: { summary: 'UploadItem[]' },
        defaultValue: { summary: '[]' },
      },
    },
    onFilesAdded: {
      control: false,
      description:
        'Runs with the files that passed the checks. Start uploads here and add them to `items`.',
      table: {
        type: { summary: '(files: File[]) => void' },
      },
    },
    onFilesRejected: {
      control: false,
      description:
        'Runs with the files that failed a check and the reason (`type`, `size` or `count`).',
      table: {
        type: { summary: '(rejections: UploadRejection[]) => void' },
      },
    },
    onRemove: {
      ...handlerControl,
      description:
        'Shows a remove button on each item. While a file uploads, the button cancels it.',
      table: {
        type: { summary: '(item: UploadItem) => void | Promise<void>' },
      },
    },
    onRetry: {
      ...handlerControl,
      description: 'Shows a retry button on items in the error state.',
      table: {
        type: { summary: '(item: UploadItem) => void | Promise<void>' },
      },
    },
    confirmRemove: {
      ...confirmControl({
        title: 'Delete this file?',
        message: 'You can upload it again later.',
        okText: 'Delete',
        cancelText: 'Keep',
      }),
      description:
        'Asks before removing a file. Takes `true`, an `AttachmentConfirmation` object, or a function that gets the item and returns either, so the copy can name the file.',
      table: {
        type: {
          summary:
            'boolean | AttachmentConfirmation | ((item: UploadItem) => boolean | AttachmentConfirmation)',
        },
        defaultValue: { summary: 'false' },
      },
    },
    confirmRetry: {
      ...confirmControl({
        title: 'Upload again?',
        message: 'The file will upload from the start.',
        okText: 'Upload',
        cancelText: 'Not now',
      }),
      description:
        'Asks before retrying a file. Takes the same values as `confirmRemove`.',
      table: {
        type: {
          summary:
            'boolean | AttachmentConfirmation | ((item: UploadItem) => boolean | AttachmentConfirmation)',
        },
        defaultValue: { summary: 'false' },
      },
    },
    formatRejection: {
      control: { type: 'inline-radio' },
      options: ['default', 'short'],
      mapping: {
        default: undefined,
        short: (rejection: UploadRejection) =>
          `${rejection.file.name} was rejected (${rejection.reason}).`,
      },
      description: 'Builds the message shown for each rejected file.',
      table: {
        type: { summary: '(rejection: UploadRejection) => string' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the root element.',
      table: {
        type: { summary: 'string' },
      },
    },
  },
  args: {
    multiple: true,
    disabled: false,
    size: 'md',
    variant: 'dashed',
    itemsPlacement: 'bottom',
    sources: 'none' as never,
    classNames: 'none' as never,
    title: 'default' as never,
    layout: 'list',
    progressDisplay: 'border',
    rounded: 'lg',
    cardOrientation: 'vertical',
    navigation: 'scroll',
    itemsPerView: 'off' as never,
    maxSize: 10 * MB,
    maxFiles: 5,
    icon: 'cloud' as never,
    onRemove: ON,
    onRetry: ON,
    confirmRemove: 'off' as never,
    confirmRetry: 'off' as never,
    formatRejection: 'default' as never,
  },
}

export default meta
type Story = StoryObj<typeof Upload>

export const Default: Story = {}

export const Restricted: Story = {
  args: {
    accept: 'image/*,.pdf',
    maxSize: 2 * MB,
    maxFiles: 3,
    description: 'PNG, JPG or PDF, up to 2 MB each',
  },
}

export const SingleFile: Story = {
  args: {
    multiple: false,
    size: 'sm',
    accept: '.pdf',
    title: 'resume' as never,
    description: 'PDF only',
  },
}

export const Variants: Story = {
  render: args => (
    <div className="flex flex-col gap-space-md">
      {(['dashed', 'solid', 'ghost'] as const).map(variant => (
        <Upload
          key={variant}
          {...args}
          variant={variant}
          size="sm"
          description={`variant="${variant}"`}
        />
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The three border styles of the drop area.',
      },
    },
  },
}

export const Customized: Story = {
  args: {
    variant: 'solid',
    icon: 'image' as never,
    title: 'with browse' as never,
    description: 'Figma, Sketch or PNG files',
    browseLabel: 'pick them',
    classNames: 'brand' as never,
  },
  parameters: {
    docs: {
      description: {
        story:
          'A solid border, a custom icon, copy from a `title` function that keeps the browse text, and brand colors through `classNames`. Drag a file over it to see the custom drag color.',
      },
    },
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const WithFiles: Story = {
  args: {
    items: [
      {
        id: '1',
        name: 'brand-guidelines.pdf',
        size: 3_200_000,
        status: 'success',
      },
      {
        id: '2',
        name: 'hero-banner.png',
        type: 'image/png',
        size: 1_400_000,
        status: 'uploading',
        progress: 48,
      },
      {
        id: '3',
        name: 'launch-video.mp4',
        type: 'video/mp4',
        size: 92_000_000,
        status: 'error',
        error: 'Upload failed. Try again.',
      },
    ],
  },
}

export const Cards: Story = {
  args: {
    ...WithFiles.args,
    layout: 'cards',
    items: [
      ...(WithFiles.args?.items ?? []),
      { id: '4', name: 'moodboard.png', type: 'image/png', size: 2_100_000 },
      { id: '5', name: 'notes.docx', size: 48_000 },
    ],
  },
}

export const HorizontalCards: Story = {
  args: {
    ...Cards.args,
    cardOrientation: 'horizontal',
    orientation: 'vertical',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Horizontal cards stacked in a vertical group. The card shape and the group direction are set apart, so any mix works.',
      },
    },
  },
}

export const WithConfirmation: Story = {
  args: {
    ...WithFiles.args,
    confirmRemove: 'per file' as never,
    confirmRetry: 'default' as never,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Remove and retry ask first. The remove dialog names the file through a function. Switch the confirmation controls to try each form.',
      },
    },
  },
}

const useSimulatedUploads = () => {
  const [items, setItems] = useState<UploadItem[]>([])
  const timers = useRef(new Map<string, ReturnType<typeof setInterval>>())

  useEffect(() => {
    const active = timers.current
    return () => active.forEach(clearInterval)
  }, [])

  const start = useCallback((id: string) => {
    const timer = setInterval(() => {
      setItems(current =>
        current.map(item => {
          if (item.id !== id || item.status !== 'uploading') return item
          const next = (item.progress ?? 0) + 10
          if (next < 100) return { ...item, progress: next }
          clearInterval(timers.current.get(id))
          const failed = item.name.toLowerCase().includes('fail')
          return failed
            ? { ...item, status: 'error', error: 'Upload failed. Try again.' }
            : { ...item, status: 'success', progress: 100 }
        })
      )
    }, 250)
    timers.current.set(id, timer)
  }, [])

  const add = useCallback(
    (files: File[]) => {
      const added = files.map(file => ({
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'uploading' as const,
        progress: 0,
      }))
      setItems(current => [...current, ...added])
      added.forEach(item => start(item.id))
    },
    [start]
  )

  const remove = useCallback((item: UploadItem) => {
    clearInterval(timers.current.get(item.id))
    setItems(current => current.filter(i => i.id !== item.id))
  }, [])

  const retry = useCallback(
    (item: UploadItem) => {
      setItems(current =>
        current.map(i =>
          i.id === item.id
            ? {
                ...i,
                name: i.name.replace(/fail/i, 'retry'),
                status: 'uploading',
                progress: 0,
                error: undefined,
              }
            : i
        )
      )
      start(item.id)
    },
    [start]
  )

  const clear = useCallback(() => {
    timers.current.forEach(clearInterval)
    setItems([])
  }, [])

  return { items, add, remove, retry, clear }
}

const SimulatedUpload = (args: UploadProps) => {
  const uploads = useSimulatedUploads()
  return (
    <Upload
      {...args}
      items={uploads.items}
      onFilesAdded={uploads.add}
      onRemove={args.onRemove && uploads.remove}
      onRetry={args.onRetry && uploads.retry}
    />
  )
}

export const Interactive: Story = {
  render: args => <SimulatedUpload {...args} />,
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'Drop or pick files to see them upload. A file with "fail" in its name fails so you can try the retry action.',
      },
    },
  },
}

export const WithSources: Story = {
  render: args => <SimulatedUpload {...args} />,
  args: {
    sources: 'cloud' as never,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'Buttons for other places to pick files from. The provider buttons here stand in for a real picker and hand two files to `addFiles` after a short wait, so they go through the same checks as local files.',
      },
    },
  },
}

export const ItemsPlacement: Story = {
  render: args => (
    <div className="flex w-[48rem] flex-col gap-space-lg">
      <Upload {...args} itemsPlacement="end" />
      <Upload {...args} itemsPlacement="top" />
    </div>
  ),
  args: {
    ...WithFiles.args,
    size: 'sm',
    listMaxHeight: 200,
  },
  parameters: {
    freeWidth: true,
    docs: {
      description: {
        story:
          'The file list beside the drop area with `end`, and above it with `top`. `start` and `bottom` mirror these. Side placements stack again in narrow containers.',
      },
    },
  },
}

const UploadDialogRecipe = (args: UploadProps) => {
  const [open, setOpen] = useState(false)
  const uploads = useSimulatedUploads()
  const busy = uploads.items.some(item => item.status === 'uploading')

  const close = () => {
    setOpen(false)
    uploads.clear()
  }

  return (
    <>
      <Button icon={<FiFilePlus />} onClick={() => setOpen(true)}>
        Upload files
      </Button>
      <Dialog
        open={open}
        onOpenChange={next => (next ? setOpen(true) : close())}
        title="Upload files"
        description="Add files from your device or a connected drive."
        size="md"
      >
        <Dialog.Content>
          <Upload
            {...args}
            items={uploads.items}
            onFilesAdded={uploads.add}
            onRemove={uploads.remove}
            onRetry={uploads.retry}
          />
        </Dialog.Content>
        <Dialog.Footer>
          <Button variant="ghost" onClick={close}>
            Cancel
          </Button>
          <Button
            disabled={uploads.items.length === 0 || busy}
            onClick={() => setOpen(false)}
          >
            Done
          </Button>
        </Dialog.Footer>
      </Dialog>
    </>
  )
}

export const InDialog: Story = {
  render: args => <UploadDialogRecipe {...args} />,
  args: {
    sources: 'cloud' as never,
    size: 'sm',
    listMaxHeight: 240,
  },
  parameters: {
    freeWidth: true,
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'Upload inside a `Dialog`. The dialog owns the list of files, Cancel clears it, and Done stays off until every upload finishes.',
      },
    },
  },
}

const AttachMenuRecipe = () => {
  const uploads = useSimulatedUploads()
  const picker = useFilePicker({
    maxSize: 10 * 1024 * 1024,
    currentCount: uploads.items.length,
    maxFiles: 5,
    onFilesAdded: uploads.add,
  })

  return (
    <div className="flex w-[28rem] flex-col gap-space-sm">
      <div className="flex items-center gap-space-xs">
        <Dropdown
          align="start"
          trigger={
            <Button
              variant="outlineLight"
              size="sm"
              icon={<FiPaperclip />}
              aria-label="Attach files"
            />
          }
          items={[
            {
              label: 'From this device',
              icon: FiHardDrive,
              onClick: picker.open,
            },
            { type: 'separator' },
            {
              label: 'Google Drive',
              icon: SiGoogledrive,
              onClick: () =>
                providerSource('drive')({ addFiles: picker.addFiles }),
            },
            {
              label: 'Dropbox',
              icon: SiDropbox,
              onClick: () =>
                providerSource('dropbox')({ addFiles: picker.addFiles }),
            },
          ]}
        />
        <span className="text-label-sm text-ds-subtle">
          Attach up to 5 files
        </span>
        <input {...picker.inputProps} />
      </div>

      {picker.rejections.length > 0 && (
        <p role="alert" className="text-label-sm text-ds-destructive">
          {picker.rejections.length} file(s) could not be attached.
        </p>
      )}

      {uploads.items.length > 0 && (
        <AttachmentGroup
          aria-label="Attached files"
          orientation="vertical"
          maxHeight={240}
        >
          {uploads.items.map(item => (
            <Attachment
              key={item.id}
              size="sm"
              name={item.name}
              fileSize={item.size}
              type={item.type}
              status={item.status}
              progress={item.progress}
              error={item.error}
              onRemove={() => uploads.remove(item)}
              onRetry={() => uploads.retry(item)}
            />
          ))}
        </AttachmentGroup>
      )}
    </div>
  )
}

export const FromMenu: Story = {
  render: () => <AttachMenuRecipe />,
  parameters: {
    freeWidth: true,
    chromatic: { disableSnapshot: true },
    controls: { disable: true },
    docs: {
      description: {
        story:
          'No drop area at all. An icon button opens a menu, "From this device" calls `open` from `useFilePicker`, and the drive items pass their files to `addFiles`. The attached files render with `Attachment`.',
      },
    },
  },
}
