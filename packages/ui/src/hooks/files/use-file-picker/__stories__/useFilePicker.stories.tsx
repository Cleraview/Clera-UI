import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FiPaperclip } from 'react-icons/fi'
import { Button } from '@/components/button'
import { formatFileSize } from '@/components/attachment'
import { useFilePicker, type UseFilePickerOptions } from '..'

const MB = 1024 * 1024

const PickerDemo = (options: UseFilePickerOptions) => {
  const [files, setFiles] = useState<File[]>([])
  const picker = useFilePicker({
    ...options,
    currentCount: files.length,
    onFilesAdded: added => setFiles(current => [...current, ...added]),
  })

  return (
    <div className="flex w-[24rem] flex-col gap-space-sm">
      <div className="flex items-center gap-space-xs">
        <Button
          icon={<FiPaperclip />}
          disabled={options.disabled}
          onClick={picker.open}
        >
          Choose files
        </Button>
        {files.length > 0 && (
          <Button
            variant="ghost"
            onClick={() => {
              setFiles([])
              picker.clearRejections()
            }}
          >
            Clear
          </Button>
        )}
        <input {...picker.inputProps} />
      </div>

      {files.length > 0 && (
        <ul className="flex flex-col gap-1 text-ds-label-md text-ds-default">
          {files.map((file, i) => (
            <li key={`${file.name}-${i}`}>
              {file.name}{' '}
              <span className="text-ds-subtle">
                {formatFileSize(file.size)}
              </span>
            </li>
          ))}
        </ul>
      )}

      {picker.rejections.length > 0 && (
        <ul role="alert" className="text-ds-label-sm text-ds-destructive">
          {picker.rejections.map((rejection, i) => (
            <li key={`${rejection.file.name}-${i}`}>
              {rejection.file.name} was rejected ({rejection.reason})
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const PasteDemo = (options: UseFilePickerOptions) => {
  const [names, setNames] = useState<string[]>([])
  const picker = useFilePicker({
    ...options,
    onFilesAdded: added =>
      setNames(current => [...current, ...added.map(file => file.name)]),
  })

  return (
    <div className="flex w-[24rem] flex-col gap-space-sm">
      <textarea
        aria-label="Message"
        placeholder="Paste an image or file here, or attach one"
        className="min-h-24 rounded-md border border-ds-input bg-ds-elevation-surface p-space-sm text-ds-label-md text-ds-default"
        onPaste={event => {
          if (event.clipboardData.files.length === 0) return
          event.preventDefault()
          picker.addFiles(event.clipboardData.files)
        }}
      />
      <div className="flex items-center gap-space-xs">
        <Button
          size="sm"
          variant="outlineLight"
          icon={<FiPaperclip />}
          aria-label="Attach files"
          onClick={picker.open}
        />
        <span className="text-ds-label-sm text-ds-subtle">
          {names.length > 0 ? names.join(', ') : 'Nothing attached yet'}
        </span>
        <input {...picker.inputProps} />
      </div>
    </div>
  )
}

const meta: Meta<typeof PickerDemo> = {
  title: 'Hooks/Files/useFilePicker',
  component: PickerDemo,
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Hooks/Files/useUploadQueue',
        text: 'To upload the files people pick, use {useUploadQueue}.',
      },
      {
        title: 'Components/Upload',
        text: 'For a ready made upload field, use {upload}.',
      },
    ],
    layout: 'centered',
  },
  argTypes: {
    accept: {
      control: 'text',
      description:
        'Allowed file types, the same as the native `accept` attribute. Supports extensions (`.pdf`), wildcards (`image/*`) and exact MIME types. Files from `addFiles` are checked against it too.',
      table: { type: { summary: 'string' } },
    },
    multiple: {
      control: 'boolean',
      description:
        'Allow more than one file at a time. When off, only the first file of each pick is kept.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    maxSize: {
      control: 'number',
      description: 'Largest allowed file size in bytes.',
      table: { type: { summary: 'number' } },
    },
    maxFiles: {
      control: 'number',
      description:
        'Most files allowed in total, counting `currentCount`. Only applies when `multiple` is on.',
      table: { type: { summary: 'number' } },
    },
    currentCount: {
      control: false,
      description:
        'How many files the list already holds, so `maxFiles` counts them. Pass the length of your own list.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Makes `open` and `addFiles` do nothing.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    name: {
      control: 'text',
      description: 'Name of the hidden file input, for native form posts.',
      table: { type: { summary: 'string' } },
    },
    onFilesAdded: {
      control: false,
      description: 'Runs with the files that passed every check.',
      table: { type: { summary: '(files: File[]) => void' } },
    },
    onFilesRejected: {
      control: false,
      description:
        'Runs with the files that failed a check and the reason: `type`, `size` or `count`.',
      table: { type: { summary: '(rejections: FileRejection[]) => void' } },
    },
  },
  args: {
    accept: 'image/*,.pdf',
    multiple: true,
    maxSize: 5 * MB,
    maxFiles: 3,
    disabled: false,
  },
}

export default meta
type Story = StoryObj<typeof PickerDemo>

export const Default: Story = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
}

export const Paste: Story = {
  render: args => <PasteDemo {...args} />,
  args: {
    accept: 'image/*',
    maxFiles: undefined,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
}
