import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FiPaperclip } from 'react-icons/fi'
import { AttachmentGroup } from '@/components/attachment'
import { Button } from '@/components/button'
import { useFilePicker } from '@/hooks/files/use-file-picker'
import {
  useUploadQueue,
  type UploadQueueUploadFn,
  type UseUploadQueueOptions,
} from '..'

interface StoredFile {
  key: string
  fileName: string
  bytes: number
}

const failedOnce = new Set<string>()

const fakeUpload: UploadQueueUploadFn<StoredFile> = (
  file,
  { onProgress, signal }
) =>
  new Promise((resolve, reject) => {
    let progress = 0
    const timer = setInterval(() => {
      progress += 10
      onProgress(progress)
      if (progress < 100) return
      clearInterval(timer)
      if (
        file.name.toLowerCase().includes('fail') &&
        !failedOnce.has(file.name)
      ) {
        failedOnce.add(file.name)
        reject(new Error('The server rejected this file. Try again.'))
        return
      }
      resolve({
        key: `uploads/${file.name}`,
        fileName: file.name,
        bytes: file.size,
      })
    }, 200)
    signal.addEventListener('abort', () => {
      clearInterval(timer)
      reject(new Error('Upload aborted'))
    })
  })

const toAttachment = (record: StoredFile) => ({
  id: record.key,
  name: record.fileName,
  fileSize: record.bytes,
})

type DemoProps = Partial<UseUploadQueueOptions<StoredFile>>

const QueueDemo = ({ concurrency, autoRetry, preview }: DemoProps) => {
  const queue = useUploadQueue({
    upload: fakeUpload,
    toAttachment,
    concurrency,
    autoRetry,
    preview,
  })
  const picker = useFilePicker({ onFilesAdded: queue.add })

  return (
    <div className="flex w-[28rem] flex-col gap-space-sm">
      <div className="flex items-center gap-space-xs">
        <Button size="sm" icon={<FiPaperclip />} onClick={picker.open}>
          Add files
        </Button>
        <input {...picker.inputProps} />
        <Button
          size="sm"
          variant="outlineLight"
          disabled={!queue.isUploading}
          onClick={queue.cancelAll}
        >
          Cancel all
        </Button>
        <Button
          size="sm"
          variant="outlineLight"
          disabled={!queue.hasErrors}
          onClick={queue.retryAll}
        >
          Retry failed
        </Button>
      </div>
      <output className="text-ds-label-sm text-ds-subtle">
        {queue.isUploading
          ? `Uploading, ${queue.progress}% done`
          : `${queue.results.length} uploaded`}
      </output>
      {queue.items.length > 0 && (
        <AttachmentGroup
          aria-label="Files"
          orientation="vertical"
          maxHeight={280}
          items={queue.attachments}
          size="sm"
        />
      )}
    </div>
  )
}

const meta: Meta<typeof QueueDemo> = {
  title: 'Hooks/Files/useUploadQueue',
  component: QueueDemo,
  parameters: {
    related: [
      {
        title: 'Hooks/Files/useFilePicker',
        text: 'To let people pick files, use {useFilePicker}.',
      },
      {
        title: 'Components/Upload',
        text: 'For a ready made upload field, use {upload}.',
      },
    ],
    layout: 'centered',
    chromatic: { disableSnapshot: true },
  },
  tags: ['dev'],
  argTypes: {
    upload: {
      control: false,
      description:
        'Sends one file. Gets the file and `{ onProgress, signal }`, reports progress from 0 to 100, stops when `signal` aborts and returns a promise with your API response.',
      table: {
        type: {
          summary:
            '(file: File, context: { onProgress: (percent: number) => void, signal: AbortSignal }) => Promise<TResult>',
        },
      },
      type: { name: 'function', required: true },
    },
    toAttachment: {
      control: false,
      description:
        'Turns your API response into what the list shows, like `name`, `fileSize`, `href` or `previewUrl`. Return only what the server adds or changes. While a file uploads, the queue reads these from the `File`. The `id` you return is used for `initial` records only.',
      table: {
        type: {
          summary:
            '(result: TResult, file?: File) => { id?, name?, fileSize?, type?, href?, previewUrl? }',
        },
      },
    },
    initial: {
      control: false,
      description:
        'Records that are already on the server, like the files of a record being edited. They start as uploaded items and go through `toAttachment`.',
      table: {
        type: { summary: 'TResult[]' },
      },
    },
    concurrency: {
      control: { type: 'number', min: 1, max: 5 },
      description:
        'How many files upload at the same time. The rest wait in the `queued` state.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '3' },
      },
    },
    autoRetry: {
      control: { type: 'number', min: 0, max: 3 },
      description:
        'How many times a failed upload starts again by itself before it shows an error.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    preview: {
      control: 'boolean',
      description:
        'Shows a local preview for images while they upload. The preview URLs are released on remove, reset and unmount.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    formatError: {
      control: false,
      description:
        'Builds the error shown on a failed item. By default it shows the message of the thrown error.',
      table: {
        type: {
          summary: '(error: unknown, item: UploadQueueItem) => ReactNode',
        },
      },
    },
    onUploaded: {
      control: false,
      description: 'Runs with your API response each time a file finishes.',
      table: {
        type: {
          summary: '(result: TResult, item: UploadQueueItem) => void',
        },
      },
    },
    onError: {
      control: false,
      description:
        'Runs when a file fails after its automatic retries, with the thrown error.',
      table: {
        type: { summary: '(error: unknown, item: UploadQueueItem) => void' },
      },
    },
    onSettled: {
      control: false,
      description:
        'Runs once nothing is uploading or waiting anymore, with every item.',
      table: {
        type: { summary: '(items: UploadQueueItem[]) => void' },
      },
    },
    onRemove: {
      control: false,
      description:
        'Runs before an uploaded file leaves the list, so you can delete it on the server. If it throws, the file stays. Files that are still uploading are aborted instead.',
      table: {
        type: {
          summary: '(item: UploadQueueItem) => void | Promise<void>',
        },
      },
    },
  },
  args: {
    concurrency: 3,
    autoRetry: 0,
    preview: true,
  },
}

export default meta
type Story = StoryObj<typeof QueueDemo>

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Add a few files to watch them upload. A file with "fail" in its name fails once. Lower `concurrency` to see files wait their turn.',
      },
    },
  },
}

export const OneAtATime: Story = {
  args: {
    concurrency: 1,
    autoRetry: 1,
  },
  parameters: {
    docs: {
      description: {
        story:
          'One upload at a time with one automatic retry, so a file with "fail" in its name succeeds without a click.',
      },
    },
  },
}
