import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useArgs } from 'storybook/preview-api'
import { action } from 'storybook/actions'
import { FiDownload, FiShare2 } from 'react-icons/fi'
import { Button } from '@/components/button'
import { Lightbox, type LightboxImage, type LightboxProps } from '..'
import { lightboxImages } from './lightboxSamples'

const callback = (name: string) => ({
  options: ['off', 'on'],
  mapping: { off: undefined, on: action(name) },
  control: { type: 'inline-radio' as const },
})

const downloadAction = (image: LightboxImage) => (
  <Button
    asChild
    variant="ghost"
    size="xl"
    rounded="full"
    className="bg-ds-scrim px-space-sm text-ds-on-scrim hover:bg-ds-scrim-hovered"
  >
    <a href={image.src} download aria-label={`Download ${image.alt}`}>
      <FiDownload aria-hidden="true" />
    </a>
  </Button>
)

const meta: Meta<typeof Lightbox> = {
  title: 'Components/Lightbox',
  tags: ['category:overlays'],
  component: Lightbox,
  parameters: {
    related: [
      {
        title: 'Components/Dialog',
        text: 'To show any other content in a modal, use a {dialog}.',
      },
      {
        title: 'Components/Attachment',
        text: 'To preview files in a chat, use an {attachment}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        imports: [
          "import { useState } from 'react'",
          "import { Button } from '@clera/ui'",
        ],
        hooks: [
          'const [open, setOpen] = useState(false)',
          'const images = {{images}}',
        ],
        bind: { images: 'images', open: 'open', onOpenChange: 'setOpen' },
        props: {
          actions: {
            none: null,
            download: {
              jsx: 'image => (\n  <a href={image.src} download>\n    Download\n  </a>\n)',
            },
          },
          counterLabel: {
            default: null,
            words: {
              jsx: '(index, total) => `Photo ${index + 1} of ${total}`',
            },
          },
          onIndexChange: {
            off: null,
            on: { jsx: "index => console.log('Showing', index)" },
          },
        },
        wrap: {
          before: [
            '<>',
            '  <Button onClick={() => setOpen(true)}>View photos</Button>',
          ],
          after: ['</>'],
        },
      },
    },
  },
  argTypes: {
    images: {
      control: 'object',
      description:
        'The photos to page through. Each has a `src`, an `alt` for screen readers, an optional `caption` and an optional smaller `thumbnail`.',
      table: { type: { summary: 'LightboxImage[]' } },
    },
    open: {
      control: false,
      description: 'Whether the viewer is open. Pair it with `onOpenChange`.',
      table: { type: { summary: 'boolean' } },
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Opens the viewer on mount when you do not control `open`.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onOpenChange: {
      ...callback('onOpenChange'),
      description:
        'Called when the viewer opens or closes, from the close button, Escape or a click outside.',
      table: { type: { summary: '(open: boolean) => void' } },
    },
    index: {
      control: false,
      description:
        'The photo on screen, counted from 0. Pair it with `onIndexChange`.',
      table: { type: { summary: 'number' } },
    },
    defaultIndex: {
      control: { type: 'number', min: 0 },
      description: 'The photo to start on when you do not control `index`.',
      table: { type: { summary: 'number' }, defaultValue: { summary: '0' } },
    },
    onIndexChange: {
      ...callback('onIndexChange'),
      description:
        'Called with the new index when someone moves to another photo.',
      table: { type: { summary: '(index: number) => void' } },
    },
    loop: {
      control: 'boolean',
      description:
        'Goes from the last photo back to the first and the other way.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    counter: {
      control: 'boolean',
      description:
        'Shows the position, like 2 / 6, when there is more than one photo.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    thumbnails: {
      control: 'boolean',
      description: 'Shows a strip of every photo at the bottom to jump to.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    swipe: {
      control: 'boolean',
      description: 'Moves between photos with a horizontal swipe or drag.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    actions: {
      control: { type: 'inline-radio' },
      options: ['none', 'download'],
      mapping: { none: undefined, download: downloadAction },
      description:
        'Buttons in the top bar before the close button. Pass a function to get the photo on screen and its index, for things like download or share.',
      table: {
        type: {
          summary:
            'ReactNode | ((image: LightboxImage, index: number) => ReactNode)',
        },
      },
    },
    label: {
      control: 'text',
      description: 'The accessible name of the viewer.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Image viewer'" },
      },
    },
    closeLabel: {
      control: 'text',
      description: 'The accessible name of the close button.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Close'" },
      },
    },
    previousLabel: {
      control: 'text',
      description: 'The accessible name of the previous button.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Previous image'" },
      },
    },
    nextLabel: {
      control: 'text',
      description: 'The accessible name of the next button.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'Next image'" },
      },
    },
    counterLabel: {
      control: { type: 'inline-radio' },
      options: ['default', 'words'],
      mapping: {
        default: undefined,
        words: (index: number, total: number) =>
          `Photo ${index + 1} of ${total}`,
      },
      description: 'Writes the counter text, for other formats or languages.',
      table: {
        type: { summary: '(index: number, total: number) => string' },
        defaultValue: { summary: '`${index + 1} / ${total}`' },
      },
    },
    thumbnailsLabel: {
      control: 'text',
      description: 'The accessible name of the thumbnail strip.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'All images'" },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the viewer panel.',
      table: { type: { summary: 'string' } },
    },
  },
  args: {
    images: lightboxImages,
    defaultOpen: false,
    onOpenChange: 'off' as never,
    defaultIndex: 0,
    onIndexChange: 'off' as never,
    loop: false,
    counter: true,
    thumbnails: true,
    swipe: true,
    actions: 'none' as never,
    label: 'Image viewer',
    closeLabel: 'Close',
    previousLabel: 'Previous image',
    nextLabel: 'Next image',
    counterLabel: 'default' as never,
    thumbnailsLabel: 'All images',
    className: '',
  },
}

export default meta

type Story = StoryObj<typeof Lightbox>

const PhotoGrid = ({ onOpenChange, onIndexChange, ...args }: LightboxProps) => {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const show = (start: number) => {
    setIndex(start)
    setOpen(true)
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-space-xs">
        {args.images.map((image, imageIndex) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Open ${image.alt}`}
            className="size-28 cursor-pointer overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
            onClick={() => show(imageIndex)}
          >
            <img
              src={image.src}
              alt=""
              className="size-full object-cover transition-transform duration-(--duration-ds-normal) hover:scale-105"
            />
          </button>
        ))}
      </div>
      <Lightbox
        {...args}
        open={open}
        onOpenChange={next => {
          setOpen(next)
          onOpenChange?.(next)
        }}
        index={index}
        onIndexChange={next => {
          setIndex(next)
          onIndexChange?.(next)
        }}
      />
    </>
  )
}

const ButtonTrigger = (args: LightboxProps) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>View photos</Button>
      <Lightbox
        {...args}
        open={open}
        onOpenChange={next => {
          setOpen(next)
          args.onOpenChange?.(next)
        }}
      />
    </>
  )
}

export const Default: Story = {
  render: args => <PhotoGrid {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'Click a photo to open it full screen. Move with the arrows, the arrow keys, a swipe or the thumbnails, and close with Escape.',
      },
    },
  },
}

export const WithActions: Story = {
  render: args => <ButtonTrigger {...args} />,
  args: {
    actions: 'download' as never,
    loop: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pass `actions` as a function to add buttons for the photo on screen, like download. `loop` wraps from the last photo back to the first.',
      },
    },
  },
}

export const SinglePhoto: Story = {
  render: args => <ButtonTrigger {...args} />,
  args: {
    images: lightboxImages.slice(0, 1),
  },
  parameters: {
    docs: {
      description: {
        story:
          'With one photo the counter, the arrows and the thumbnails hide on their own.',
      },
    },
  },
}

export const Minimal: Story = {
  render: args => <ButtonTrigger {...args} />,
  args: {
    thumbnails: false,
    counter: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Turn off `thumbnails` and `counter` for a quiet viewer with only the photo and its arrows.',
      },
    },
  },
}

export const OpenOnLoad: Story = {
  args: {
    defaultOpen: true,
    defaultIndex: 1,
    actions: 'download' as never,
  },
  parameters: {
    layout: 'fullscreen',
    docs: { disable: true },
  },
}

export const ShareAction: Story = {
  render: args => (
    <ButtonTrigger
      {...args}
      actions={(image, index) => (
        <Button
          variant="ghost"
          size="xl"
          rounded="full"
          aria-label={`Share ${image.alt}`}
          icon={<FiShare2 aria-hidden="true" />}
          className="bg-ds-scrim text-ds-on-scrim hover:bg-ds-scrim-hovered"
          onClick={() => action('share')(image.src, index)}
        />
      )}
    />
  ),
  parameters: {
    controls: { exclude: ['actions'] },
    docs: {
      description: {
        story:
          'Any of our buttons fit in the top bar. Use the `bg-ds-scrim` and `text-ds-on-scrim` tokens so they read on the dark backdrop in both themes.',
      },
    },
  },
}

export const Playground: Story = {
  args: { open: false },
  render: function Render({ onOpenChange, ...args }) {
    const [{ open }, updateArgs] = useArgs()
    return (
      <>
        <Button onClick={() => updateArgs({ open: true })}>View photos</Button>
        <Lightbox
          {...args}
          open={Boolean(open)}
          onOpenChange={next => {
            updateArgs({ open: next })
            onOpenChange?.(next)
          }}
        />
      </>
    )
  },
}
