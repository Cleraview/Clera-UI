import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FiPaperclip, FiStar, FiUser } from 'react-icons/fi'
import TeamImage from '@clera/assets/photos/team/team-sharing.jpg'
import CollaborationImage from '@clera/assets/photos/team/collaboration.jpg'
import DashboardImage from '@clera/assets/images/dashboard-capture.png'
import RegroupingImage from '@clera/assets/photos/team/regrouping.jpg'
import {
  Attachment,
  AttachmentGroup,
  type AttachmentGroupItem,
  type AttachmentGroupProps,
  type AttachmentGroupNavigation,
  type AttachmentGroupOrientation,
  type AttachmentProps,
} from '..'

const urlOf = (image: unknown) =>
  typeof image === 'string' ? image : (image as { src: string }).src

const teamImageUrl = urlOf(TeamImage)
const collaborationUrl = urlOf(CollaborationImage)
const dashboardUrl = urlOf(DashboardImage)
const regroupingUrl = urlOf(RegroupingImage)

const noop = () => undefined

const ON = 'on' as never

const handlerControl = {
  control: { type: 'inline-radio' as const },
  options: ['on', 'off'],
  mapping: { on: noop, off: undefined },
}

const confirmControl = (custom: Record<string, string>) => ({
  control: { type: 'inline-radio' as const },
  options: ['off', 'default', 'custom'],
  mapping: { off: false, default: true, custom },
})

const SAMPLE_FIELDS = [
  'name',
  'type',
  'fileSize',
  'status',
  'progress',
  'error',
  'previewUrl',
  'href',
  'icon',
] as const

type SampleField = (typeof SAMPLE_FIELDS)[number]
type SampleFile = Pick<AttachmentProps, SampleField> & {
  name: string
}

const isSampleField = (key: string) =>
  (SAMPLE_FIELDS as readonly string[]).includes(key)

const sharedArgs = (args: AttachmentProps) =>
  Object.fromEntries(
    Object.entries(args).filter(([key]) => !isSampleField(key))
  ) as Omit<AttachmentProps, SampleField>

const sampleOverrides = (args: AttachmentProps) =>
  Object.fromEntries(
    Object.entries(args).filter(
      ([key, value]) => isSampleField(key) && value !== undefined
    )
  ) as Partial<Pick<AttachmentProps, SampleField>>

const renderFiles = (args: AttachmentProps, files: SampleFile[]) =>
  files.map((file, i) => (
    <Attachment
      key={i}
      {...sharedArgs(args)}
      {...file}
      {...sampleOverrides(args)}
    />
  ))

const compared = (prop: string) => ({
  [prop]: { control: false as const },
})

const fileTypes: SampleFile[] = [
  { name: 'cover.jpg', type: 'image/jpeg', fileSize: 320_000 },
  { name: 'intro.mp4', type: 'video/mp4', fileSize: 48_000_000 },
  { name: 'podcast.mp3', type: 'audio/mpeg', fileSize: 9_400_000 },
  { name: 'invoice.pdf', fileSize: 120_000 },
  { name: 'assets.zip', fileSize: 86_000_000 },
  { name: 'notes.docx', fileSize: 24_000 },
  { name: 'LICENSE', fileSize: 1_100 },
]

const uploadingFiles: SampleFile[] = [
  {
    name: 'design-review.pdf',
    fileSize: 2_400_000,
    status: 'uploading',
    progress: 35,
  },
  {
    name: 'voice-note.mp3',
    type: 'audio/mpeg',
    fileSize: 3_100_000,
    status: 'uploading',
    progress: 72,
  },
  {
    name: 'avatar.png',
    type: 'image/png',
    fileSize: 210_000,
    previewUrl: teamImageUrl,
    status: 'uploading',
    progress: 50,
  },
]

const statusFiles: SampleFile[] = [
  {
    name: 'team-photo.jpg',
    type: 'image/jpeg',
    fileSize: 512_000,
    previewUrl: teamImageUrl,
    status: 'success',
  },
  {
    name: 'dashboard.png',
    type: 'image/png',
    fileSize: 1_200_000,
    previewUrl: dashboardUrl,
    status: 'uploading',
    progress: 58,
  },
  {
    name: 'brief.pdf',
    fileSize: 320_000,
    status: 'error',
    error: 'Upload failed because the connection was lost',
  },
]

const galleryFiles: SampleFile[] = [
  {
    name: 'team-photo.jpg',
    type: 'image/jpeg',
    fileSize: 512_000,
    previewUrl: teamImageUrl,
  },
  {
    name: 'collaboration.jpg',
    type: 'image/jpeg',
    fileSize: 740_000,
    previewUrl: collaborationUrl,
    status: 'uploading',
    progress: 45,
  },
  {
    name: 'dashboard.png',
    type: 'image/png',
    fileSize: 1_200_000,
    previewUrl: dashboardUrl,
  },
  {
    name: 'regrouping.jpg',
    type: 'image/jpeg',
    fileSize: 680_000,
    previewUrl: regroupingUrl,
  },
  { name: 'roadmap.pdf', fileSize: 420_000 },
  { name: 'assets.zip', fileSize: 86_000_000 },
]

const meta: Meta<typeof Attachment> = {
  title: 'Components/Attachment',
  component: Attachment,
  parameters: {
    related: [
      {
        title: 'Components/Upload',
        text: 'To let people pick and send files, use {upload}.',
      },
      {
        title: 'Components/Bubble',
        text: 'To show the message a file belongs to, use a {bubble}.',
      },
      {
        title: 'Hooks/Files/useUploadQueue',
        text: 'To track upload progress yourself, use {useUploadQueue}.',
      },
    ],
    layout: 'centered',
    playground: {
      fields: {
        table: {
          status: { options: ['idle', 'uploading', 'success', 'error'] },
        },
      },
      code: {
        props: {
          onRemove: { on: { jsx: '() => {}' }, off: null },
          onRetry: { on: { jsx: '() => {}' }, off: null },
          confirmRemove: {
            off: null,
            default: { jsx: 'true' },
            custom: {
              jsx: "{ title: 'Delete this file?', message: 'You can upload it again later.', okText: 'Delete', cancelText: 'Keep' }",
            },
          },
          confirmRetry: {
            off: null,
            default: { jsx: 'true' },
            custom: {
              jsx: "{ title: 'Upload again?', message: 'The file will upload from the start.', okText: 'Upload', cancelText: 'Not now' }",
            },
          },
          icon: {
            detected: null,
            paperclip: {
              jsx: '<FiPaperclip />',
              imports: ["import { FiPaperclip } from 'react-icons/fi'"],
            },
            star: {
              jsx: '<FiStar />',
              imports: ["import { FiStar } from 'react-icons/fi'"],
            },
            user: {
              jsx: '<FiUser />',
              imports: ["import { FiUser } from 'react-icons/fi'"],
            },
          },
        },
      },
      actions: {
        onRemove: {
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [visible, setVisible] = useState(true)'],
            guard: 'if (!visible) return null',
            handler: '() => setVisible(false)',
          },
        },
        onRetry: {
          code: {
            imports: ["import { useState } from 'react'"],
            hooks: ['const [status, setStatus] = useState({{status}})'],
            handler: "() => setStatus('uploading')",
            bind: { status: 'status' },
          },
        },
      },
    },
  },
  decorators: [
    Story => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
  tags: ['dev', 'category:chat-and-messaging'],
  argTypes: {
    name: {
      control: 'text',
      description: 'File name. Long names are truncated.',
      table: {
        type: { summary: 'string' },
      },
    },
    fileSize: {
      control: 'number',
      description: 'File size in bytes, shown in a readable unit.',
      table: {
        type: { summary: 'number' },
      },
    },
    type: {
      control: 'text',
      description:
        'MIME type. Used with the file extension to pick the file icon.',
      table: {
        type: { summary: 'string' },
      },
    },
    status: {
      control: { type: 'select' },
      options: ['idle', 'uploading', 'success', 'error'],
      description: 'Upload state of the file.',
      table: {
        type: { summary: "'idle' | 'uploading' | 'success' | 'error'" },
        defaultValue: { summary: 'idle' },
      },
    },
    progress: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description:
        'Upload progress from 0 to 100 while `status` is `uploading`. Leave it out for an indeterminate bar.',
      table: {
        type: { summary: 'number | null' },
        defaultValue: { summary: 'null' },
      },
    },
    progressDisplay: {
      control: { type: 'select' },
      options: ['border', 'bar'],
      description:
        'How upload progress is drawn. `border` traces the outline of the icon or thumbnail, `bar` shows a bar under the name.',
      table: {
        type: { summary: "'border' | 'bar'" },
        defaultValue: { summary: 'border' },
      },
    },
    layout: {
      control: { type: 'select' },
      options: ['row', 'card'],
      description:
        'A full width `row`, or a compact `card` with a large thumbnail. `cardOrientation` applies to `card`, `shape` applies to `row`, and `size` applies to both.',
      table: {
        type: { summary: "'row' | 'card'" },
        defaultValue: { summary: 'row' },
      },
    },
    shape: {
      control: { type: 'select' },
      options: ['rounded', 'circle'],
      description:
        'Row layout only. Shape of the icon area, which the progress border follows.',
      table: {
        type: { summary: "'rounded' | 'circle'" },
        defaultValue: { summary: 'rounded' },
      },
    },
    cardOrientation: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal'],
      description:
        'Card layout only. `vertical` puts the thumbnail on top with actions over it. `horizontal` puts the thumbnail on the left with actions on the right.',
      table: {
        type: { summary: "'vertical' | 'horizontal'" },
        defaultValue: { summary: 'vertical' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description:
        'Size of the attachment. Rows scale their padding, icon area, name and spinner. Vertical cards are 128px, 160px or 208px wide with a 4:3 thumbnail. Horizontal cards are 224px, 256px or 288px wide. Inside an `AttachmentGroup` with `itemsPerView`, cards take their width, height, thumbnail, icon and spinner from the group instead, and `size` only sets the text.',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    rounded: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg'],
      description:
        'Corner rounding of the attachment and its thumbnail or icon area. The progress border follows it.',
      table: {
        type: { summary: "'none' | 'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'lg' },
      },
    },
    error: {
      control: 'text',
      description: 'Message shown when `status` is `error`.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    href: {
      control: 'text',
      description: 'Turns the file name into a download link.',
      table: {
        type: { summary: 'string' },
      },
    },
    previewUrl: {
      control: 'text',
      description: 'Image shown in place of the file icon.',
      table: {
        type: { summary: 'string' },
      },
    },
    icon: {
      control: { type: 'select' },
      options: ['detected', 'paperclip', 'star', 'user'],
      mapping: {
        detected: undefined,
        paperclip: <FiPaperclip />,
        star: <FiStar />,
        user: <FiUser />,
      },
      description:
        'Custom icon in place of the detected file icon. Shown when there is no `previewUrl`.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the remove and retry actions.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onRemove: {
      ...handlerControl,
      description:
        'Shows a remove button and runs when it is clicked. Toggle it in the panel to show or hide the button.',
      table: {
        type: { summary: '() => void | Promise<void>' },
      },
    },
    onRetry: {
      ...handlerControl,
      description:
        'Shows a retry button in the error state and runs when it is clicked. Toggle it in the panel to show or hide the button.',
      table: {
        type: { summary: '() => void | Promise<void>' },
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
        'Asks before removing. Pass `true` for the default copy or an object with `title`, `message`, `okText`, `cancelText`, `okButtonVariant` and `cancelButtonVariant` to change it. When `onRemove` returns a promise, the confirm button shows a spinner until it settles.',
      table: {
        type: { summary: 'boolean | AttachmentConfirmation' },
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
        'Asks before retrying. Takes the same values as `confirmRemove`.',
      table: {
        type: { summary: 'boolean | AttachmentConfirmation' },
        defaultValue: { summary: 'false' },
      },
    },
    removeLabel: {
      control: 'text',
      description:
        'Accessible label for the remove button, followed by the file name.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Remove' },
      },
    },
    cancelLabel: {
      control: 'text',
      description:
        'Label for the remove button while the file uploads, followed by the file name. Removing during an upload cancels it.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Cancel upload' },
      },
    },
    retryLabel: {
      control: 'text',
      description:
        'Accessible label for the retry button, followed by the file name.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Retry' },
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
    progressDisplay: 'border',
    layout: 'row',
    shape: 'rounded',
    rounded: 'lg',
    size: 'md',
    cardOrientation: 'vertical',
    onRemove: ON,
    onRetry: ON,
    confirmRemove: 'off' as never,
    confirmRetry: 'off' as never,
    icon: 'detected' as never,
  },
}

export default meta
type Story = StoryObj<typeof Attachment>

const singleFile = {
  name: 'quarterly-report.pdf',
  fileSize: 2_400_000,
  type: 'application/pdf',
  status: 'idle',
} satisfies Partial<AttachmentProps>

export const Default: Story = {
  args: singleFile,
}

export const Uploading: Story = {
  args: {
    name: 'product-shot.png',
    type: 'image/png',
    fileSize: 840_000,
    status: 'uploading',
    progress: 62,
  },
}

export const Success: Story = {
  args: {
    ...singleFile,
    name: 'contract-signed.pdf',
    status: 'success',
  },
}

export const Error: Story = {
  args: {
    name: 'raw-footage.mov',
    type: 'video/quicktime',
    fileSize: 1_800_000_000,
    status: 'error',
    error: 'Upload failed. Check your connection and try again.',
  },
}

export const WithConfirmation: Story = {
  args: {
    ...Error.args,
    confirmRemove: 'default' as never,
    confirmRetry: 'custom' as never,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Click remove for the default dialog or retry for custom copy. Without these props the actions run right away.',
      },
    },
  },
}

export const FileTypes: Story = {
  render: args => (
    <div className="flex flex-col gap-2">{renderFiles(args, fileTypes)}</div>
  ),
}

export const WithPreviewAndLink: Story = {
  args: {
    name: 'team-photo.jpg',
    type: 'image/jpeg',
    fileSize: 512_000,
    previewUrl: teamImageUrl,
    href: teamImageUrl,
  },
}

export const Shapes: Story = {
  render: args => (
    <div className="flex flex-col gap-2">
      {(['rounded', 'circle'] as const).map(itemShape => (
        <div key={itemShape} className="flex flex-col gap-2">
          {renderFiles(
            { ...args, shape: itemShape } as AttachmentProps,
            uploadingFiles
          )}
        </div>
      ))}
    </div>
  ),
  argTypes: compared('shape'),
  parameters: {
    docs: {
      description: {
        story:
          'The progress border follows the shape of the icon area, rounded or circle. The spinner takes the place of the icon while the file uploads.',
      },
    },
  },
}

export const BarProgress: Story = {
  args: {
    name: 'product-shot.png',
    type: 'image/png',
    fileSize: 840_000,
    status: 'uploading',
    progress: 62,
    progressDisplay: 'bar',
  },
}

export const Card: Story = {
  args: {
    layout: 'card',
  },
  render: args => (
    <div className="flex flex-wrap items-start gap-3">
      {renderFiles(args, statusFiles)}
    </div>
  ),
  decorators: [
    Story => (
      <div className="w-[34rem]">
        <Story />
      </div>
    ),
  ],
}

export const Sizes: Story = {
  args: {
    layout: 'card',
  },
  render: args => (
    <div className="flex flex-wrap items-start gap-3">
      {(['sm', 'md', 'lg'] as const).map(size => (
        <Attachment
          key={size}
          {...sharedArgs(args)}
          size={size}
          name={`${args.layout}-${size}.jpg`}
          type="image/jpeg"
          fileSize={512_000}
          previewUrl={teamImageUrl}
          {...sampleOverrides(args)}
        />
      ))}
    </div>
  ),
  decorators: [
    Story => (
      <div className="w-[44rem]">
        <Story />
      </div>
    ),
  ],
  argTypes: compared('size'),
  parameters: {
    docs: {
      description: {
        story:
          'Switch `layout` to `row` to compare row sizes, or `cardOrientation` to `horizontal` for horizontal cards.',
      },
    },
  },
}

export const HorizontalCard: Story = {
  args: {
    layout: 'card',
    cardOrientation: 'horizontal',
  },
  render: args => (
    <div className="flex flex-col items-start gap-3">
      {renderFiles(args, statusFiles)}
    </div>
  ),
  decorators: [
    Story => (
      <div className="w-[34rem]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          'Use the `size` control to switch between 224px, 256px and 288px wide cards.',
      },
    },
  },
}

export const Rounded: Story = {
  args: {
    layout: 'card',
    status: 'uploading',
  },
  render: args => (
    <div className="flex flex-wrap items-start gap-3">
      {(['none', 'sm', 'md', 'lg'] as const).map(rounded => (
        <Attachment
          key={rounded}
          {...sharedArgs(args)}
          rounded={rounded}
          name={`rounded-${rounded}.jpg`}
          type="image/jpeg"
          fileSize={512_000}
          previewUrl={teamImageUrl}
          status="uploading"
          progress={60}
          {...sampleOverrides(args)}
        />
      ))}
    </div>
  ),
  decorators: [
    Story => (
      <div className="w-[44rem]">
        <Story />
      </div>
    ),
  ],
  argTypes: compared('rounded'),
  parameters: {
    docs: {
      description: {
        story:
          'Set `rounded` to `none`, `sm`, `md` or `lg`. The card, its thumbnail and the progress border all use the same corners.',
      },
    },
  },
}

type GroupArgs = AttachmentProps & {
  scrollPrevLabel?: string
  scrollNextLabel?: string
  navigation?: AttachmentGroupNavigation
  groupOrientation?: AttachmentGroupOrientation
  maxHeight?: number | string
  itemsPerView?: number
  items?: AttachmentGroupItem[]
  renderItem?: AttachmentGroupProps['renderItem']
}

type GroupStory = StoryObj<GroupArgs>

const groupArgTypes: GroupStory['argTypes'] = {
  itemsPerView: {
    control: { type: 'select' },
    options: ['off', 1, 1.5, 2, 2.5, 3, 3.5, 4],
    mapping: { off: undefined },
    description:
      'Group prop. How many cards fit the width of a horizontal group. The whole number is how many show in full and the fraction is how much of the next one peeks in, so `2.5` shows two cards and half of the third. Card width, height, thumbnail, icon and spinner then follow the group width, and `size` only sets the text. Rows keep their padding and icon area from `size`. Leave it off to size cards with `size`.',
    table: {
      category: 'AttachmentGroup',
      type: { summary: 'number' },
    },
  },
  scrollPrevLabel: {
    control: 'text',
    description:
      'The `scrollPrevLabel` prop of `AttachmentGroup`. Accessible label of the previous arrow in `buttons` mode.',
    table: {
      category: 'AttachmentGroup',
      type: { summary: 'string' },
      defaultValue: { summary: 'Scroll to previous files' },
    },
  },
  scrollNextLabel: {
    control: 'text',
    description:
      'The `scrollNextLabel` prop of `AttachmentGroup`. Accessible label of the next arrow in `buttons` mode.',
    table: {
      category: 'AttachmentGroup',
      type: { summary: 'string' },
      defaultValue: { summary: 'Scroll to next files' },
    },
  },
  navigation: {
    control: { type: 'select' },
    options: ['scroll', 'buttons'],
    description:
      'Group prop. `scroll` scrolls by hand with no arrows. `buttons` shows arrows on hover and turns off scrolling by hand.',
    table: {
      category: 'AttachmentGroup',
      type: { summary: "'scroll' | 'buttons'" },
      defaultValue: { summary: 'scroll' },
    },
  },
  groupOrientation: {
    control: { type: 'inline-radio' },
    options: ['horizontal', 'vertical'],
    description:
      'The `orientation` prop of `AttachmentGroup`. `horizontal` lays the files side by side and scrolls sideways. `vertical` stacks them and scrolls up and down.',
    table: {
      category: 'AttachmentGroup',
      type: { summary: "'horizontal' | 'vertical'" },
      defaultValue: { summary: 'horizontal' },
    },
  },
  maxHeight: {
    control: { type: 'select' },
    options: [200, 260, 320, '100%'],
    description:
      'Group prop. Tallest a vertical group grows before it scrolls. Pass `100%` to fill the height of the parent.',
    table: {
      category: 'AttachmentGroup',
      type: { summary: 'number | string' },
      defaultValue: { summary: '320' },
    },
  },
}

const GroupPreview = ({
  files,
  navigation,
  groupOrientation,
  maxHeight,
  itemsPerView,
  scrollPrevLabel,
  scrollNextLabel,
  ...args
}: GroupArgs & { files: SampleFile[] }) => (
  <AttachmentGroup
    scrollPrevLabel={scrollPrevLabel}
    scrollNextLabel={scrollNextLabel}
    navigation={navigation}
    itemsPerView={itemsPerView}
    orientation={groupOrientation}
    maxHeight={maxHeight}
  >
    {renderFiles(args, files)}
  </AttachmentGroup>
)

export const Group: GroupStory = {
  args: {
    layout: 'card',
    navigation: 'scroll',
    groupOrientation: 'horizontal',
    itemsPerView: 'off' as never,
  },
  argTypes: groupArgTypes,
  render: args => <GroupPreview {...args} files={galleryFiles} />,
  parameters: {
    docs: {
      description: {
        story:
          'Scroll by hand with a trackpad swipe, touch, or Shift and the mouse wheel. Each side with more to see fades out over half a card. Switch `groupOrientation` to stack the cards instead.',
      },
    },
  },
}

export const GroupWithButtons: GroupStory = {
  args: {
    ...Group.args,
    navigation: 'buttons',
  },
  argTypes: groupArgTypes,
  render: args => <GroupPreview {...args} files={galleryFiles} />,
  parameters: {
    docs: {
      description: {
        story:
          'With `navigation="buttons"`, arrows appear when you hover the group. Each click moves one card, lining the next card up with the start edge, so 1, 2, 3 (half) becomes 2, 3, 4 (half). Previous does the reverse. Scrolling by hand is turned off.',
      },
    },
  },
}

export const VerticalGroup: GroupStory = {
  args: {
    layout: 'card',
    cardOrientation: 'horizontal',
    navigation: 'scroll',
    groupOrientation: 'vertical',
    itemsPerView: 'off' as never,
    maxHeight: 260,
  },
  argTypes: groupArgTypes,
  render: args => <GroupPreview {...args} files={galleryFiles} />,
  parameters: {
    docs: {
      description: {
        story:
          'Set `orientation="vertical"` to stack files in a column that scrolls up and down. Use `maxHeight` to set how tall it grows before it scrolls. The card shape and the group direction are separate, so try `groupOrientation` and `cardOrientation` together.',
      },
    },
  },
}

export const FillHeight: GroupStory = {
  args: {
    ...VerticalGroup.args,
    maxHeight: '100%',
  },
  argTypes: groupArgTypes,
  render: args => (
    <div className="flex h-72 flex-col rounded-lg border border-dashed border-ds-default p-2">
      <GroupPreview {...args} files={galleryFiles} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'With `maxHeight="100%"` a vertical group fills the height of its parent and scrolls inside it. The dashed box here is 288px tall.',
      },
    },
  },
}

export const ItemsPerView: GroupStory = {
  args: {
    ...Group.args,
    itemsPerView: 2.5,
    navigation: 'buttons',
  },
  argTypes: groupArgTypes,
  render: args => <GroupPreview {...args} files={galleryFiles} />,
  parameters: {
    docs: {
      description: {
        story:
          'Cards size themselves to fit the group. Try `1.5`, `2.5` or `3` in the panel and resize the window to see the widths follow. Changing `size` here only changes the text, because the group sets the card size.',
      },
    },
  },
}

const itemsArgTypes: GroupStory['argTypes'] = {
  ...groupArgTypes,
  items: {
    control: false,
    description:
      'Group prop. Files to render, each with an `id` and the props of one `Attachment`. Use it instead of children. `queue.attachments` from `useUploadQueue` fits as it is.',
    table: {
      category: 'AttachmentGroup',
      type: { summary: 'AttachmentGroupItem[]' },
    },
  },
  renderItem: {
    control: false,
    description:
      'Group prop. Renders one item from `items` your own way. Gets the item and its props with the group settings applied. The group adds the key.',
    table: {
      category: 'AttachmentGroup',
      type: {
        summary:
          '(item: AttachmentGroupItem, props: AttachmentProps) => ReactNode',
      },
    },
  },
}

const groupItems = galleryFiles.map((file, i) => ({
  ...file,
  id: `file-${i}`,
}))

const ItemsPreview = ({
  navigation,
  groupOrientation,
  maxHeight,
  itemsPerView,
  layout,
  size,
  rounded,
  progressDisplay,
  cardOrientation,
  custom,
}: GroupArgs & { custom?: boolean }) => {
  const [items, setItems] = useState(groupItems)
  const listed = items.map(item => ({
    ...item,
    onRemove: () =>
      setItems(current => current.filter(entry => entry.id !== item.id)),
  }))

  return (
    <AttachmentGroup
      items={listed}
      navigation={navigation}
      orientation={groupOrientation}
      maxHeight={maxHeight}
      itemsPerView={itemsPerView}
      layout={layout}
      size={size}
      rounded={rounded}
      progressDisplay={progressDisplay}
      cardOrientation={cardOrientation}
      renderItem={
        custom
          ? (item, props) => (
              <div className="flex flex-col gap-space-xs">
                <Attachment {...props} />
                <span className="text-ds-label-xs text-ds-subtle">
                  Shared by Dana
                </span>
              </div>
            )
          : undefined
      }
    />
  )
}

export const GroupFromItems: GroupStory = {
  args: {
    ...Group.args,
  },
  argTypes: itemsArgTypes,
  render: args => <ItemsPreview {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'The same group built from `items` with no `map` in your markup. `layout`, `size`, `rounded` and the other item settings on the group apply to every file, and a value on one item wins. Remove a file to see the list update.',
      },
    },
  },
}

export const CustomItems: GroupStory = {
  args: {
    ...Group.args,
  },
  argTypes: itemsArgTypes,
  render: args => <ItemsPreview {...args} custom />,
  parameters: {
    docs: {
      description: {
        story:
          '`renderItem` wraps each card with a caption. It gets the props with the group settings already applied, so the card still follows `layout` and `size`.',
      },
    },
  },
}
