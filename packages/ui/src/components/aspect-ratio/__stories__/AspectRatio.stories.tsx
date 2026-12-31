import type { Meta, StoryObj } from '@storybook/nextjs'
import CliffAtSunset from '@clera/assets/photos/nature/cliff-at-sunset.jpg'
import ForestAndSea from '@clera/assets/photos/nature/forest-and-sea.jpg'
import GreenValley from '@clera/assets/photos/nature/green-valley.jpg'
import MountainMeadow from '@clera/assets/photos/nature/mountain-meadow.jpg'
import SnowyMountains from '@clera/assets/photos/nature/snowy-mountains.jpg'
import Waterfall from '@clera/assets/photos/nature/waterfall.jpg'
import { AspectRatio } from '@/components/aspect-ratio'
import type { AspectRatioName } from '@/components/aspect-ratio'
import { Skeleton } from '@/components/skeleton'
import { elementRadiusKeys } from '@/components/_core/element-config'

const RATIOS: {
  ratio: AspectRatioName
  size: string
  image: { src: string }
  alt: string
}[] = [
  {
    ratio: 'square',
    size: '1:1',
    image: MountainMeadow,
    alt: 'A meadow below a mountain',
  },
  {
    ratio: 'video',
    size: '16:9',
    image: SnowyMountains,
    alt: 'Snowy mountains under a blue sky',
  },
  {
    ratio: 'photo',
    size: '4:3',
    image: GreenValley,
    alt: 'A river running through a green valley',
  },
  {
    ratio: 'portrait',
    size: '3:4',
    image: Waterfall,
    alt: 'A waterfall behind grey rocks',
  },
  {
    ratio: 'wide',
    size: '21:9',
    image: ForestAndSea,
    alt: 'A forest next to the sea',
  },
]

const union = (values: readonly string[]) =>
  values.map(value => `'${value}'`).join(' | ')

const ratioNames = RATIOS.map(({ ratio }) => ratio)

const meta: Meta<typeof AspectRatio> = {
  title: 'Components/Aspect Ratio',
  component: AspectRatio,
  parameters: {
    related: [
      {
        title: 'Components/Card',
        text: 'For an image with a title and text, use a {card}.',
      },
      {
        title: 'Components/Lightbox',
        text: 'To open an image at full size, use a {lightbox}.',
      },
      {
        title: 'Components/Skeleton',
        text: 'To fill the box while something loads, use a {skeleton}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          children: {
            mountains: {
              jsx: '<img src="/mountains.jpg" alt="Snowy mountains under a blue sky" />',
            },
            cliff: {
              jsx: '<img src="/cliff.jpg" alt="Someone looking at the sea from a cliff at sunset" />',
            },
          },
        },
      },
    },
  },
  tags: ['dev', 'category:content-and-media'],
  decorators: [
    Story => (
      <div className="w-[min(480px,calc(100vw-4rem))]">
        <Story />
      </div>
    ),
  ],
  args: {
    ratio: 'video',
    fit: 'cover',
    rounded: 'md',
    children: 'mountains',
  },
  argTypes: {
    ratio: {
      control: { type: 'select' },
      options: ratioNames,
      description:
        'Shape of the box, by name or as a number that divides the width by the height, like `21 / 9`.',
      table: {
        type: { summary: `${union(ratioNames)} | number` },
        defaultValue: { summary: 'video' },
      },
    },
    fit: {
      control: { type: 'inline-radio' },
      options: ['cover', 'contain'],
      description:
        'How an image or video fills the box. `cover` fills it and crops the rest. `contain` shows all of it and can leave empty space.',
      table: {
        type: { summary: "'cover' | 'contain'" },
        defaultValue: { summary: 'cover' },
      },
    },
    rounded: {
      control: { type: 'select' },
      options: elementRadiusKeys,
      description: 'Corner radius of the box. It also clips the content.',
      table: {
        type: { summary: union(elementRadiusKeys) },
        defaultValue: { summary: 'none' },
      },
    },
    shape: {
      control: { type: 'inline-radio' },
      options: ['rectangle', 'circle', 'ellipse'],
      description:
        'Outline of the box. `circle` is always 1:1, so it ignores `ratio`. `ellipse` keeps the `ratio`. Both ignore `rounded`.',
      table: {
        type: { summary: "'rectangle' | 'circle' | 'ellipse'" },
        defaultValue: { summary: 'rectangle' },
      },
    },
    children: {
      control: { type: 'inline-radio' },
      options: ['mountains', 'cliff'],
      mapping: {
        mountains: (
          <img
            src={SnowyMountains.src}
            alt="Snowy mountains under a blue sky"
          />
        ),
        cliff: (
          <img
            src={CliffAtSunset.src}
            alt="Someone looking at the sea from a cliff at sunset"
          />
        ),
      },
      description:
        'The content. An `img`, `video`, `iframe` or `picture` directly inside fills the box. Size anything else yourself.',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    className: {
      control: 'text',
      description:
        'Extra classes for the box, like `max-w-80` or a background color.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
}
export default meta

type Story = StoryObj<typeof AspectRatio>

export const Default: Story = {}

export const Ratios: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Five named shapes cover the common cases.',
      },
    },
  },
  render: ({ children: _children, ratio: _ratio, ...args }) => (
    <div className="grid grid-cols-2 items-start gap-space-md">
      {RATIOS.map(({ ratio, size, image, alt }) => (
        <div key={ratio} className="flex flex-col gap-space-xs">
          <AspectRatio {...args} ratio={ratio}>
            <img src={image.src} alt={alt} />
          </AspectRatio>
          <span className="text-ds-label-md text-ds-default">
            <span className="font-semibold">{ratio}</span> {size}
          </span>
        </div>
      ))}
    </div>
  ),
}

export const CustomRatio: Story = {
  args: { ratio: 1.91 },
  parameters: {
    docs: {
      description: {
        story:
          'Pass a number for any other shape. This one is 1.91:1, the size of a link preview.',
      },
    },
  },
}

export const Shapes: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Use `shape` for a circle or an ellipse. Any other outline works with a `clip-path` class, like the hexagon here.',
      },
    },
  },
  render: ({ children: _children, shape: _shape, ...args }) => (
    <div className="grid grid-cols-3 items-center gap-space-md">
      <AspectRatio {...args} shape="circle">
        <img src={SnowyMountains.src} alt="Snowy mountains under a blue sky" />
      </AspectRatio>
      <AspectRatio {...args} shape="ellipse" ratio="photo">
        <img
          src={GreenValley.src}
          alt="A river running through a green valley"
        />
      </AspectRatio>
      <AspectRatio
        {...args}
        ratio="square"
        className="[clip-path:polygon(25%_5%,75%_5%,100%_50%,75%_95%,25%_95%,0_50%)]"
      >
        <img src={Waterfall.src} alt="A waterfall behind grey rocks" />
      </AspectRatio>
    </div>
  ),
}

export const Contain: Story = {
  args: {
    ratio: 'square',
    fit: 'contain',
    children: 'cliff',
    className: 'max-w-72 bg-ds-neutral',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Use `fit="contain"` when nothing may be cut off, like a diagram, a logo or a person at the edge of a photo. A background color fills the empty space.',
      },
    },
  },
}

export const FocalPoint: Story = {
  args: { ratio: 'wide' },
  parameters: {
    docs: {
      description: {
        story:
          'Classes on the image win over the built-in ones, so `object-top` or `object-bottom` picks the part that stays visible.',
      },
    },
  },
  render: ({ children: _children, ...args }) => (
    <div className="flex flex-col gap-space-md">
      <AspectRatio {...args}>
        <img
          src={ForestAndSea.src}
          alt="The sea and sky above a forest"
          className="object-top"
        />
      </AspectRatio>
      <AspectRatio {...args}>
        <img
          src={ForestAndSea.src}
          alt="The trees at the bottom of the same photo"
          className="object-bottom"
        />
      </AspectRatio>
    </div>
  ),
}

export const Loading: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The box has its final height before the content is there, so the page does not jump.',
      },
    },
  },
  render: ({ children: _children, ...args }) => (
    <AspectRatio {...args}>
      <Skeleton rounded="none" className="size-full" />
    </AspectRatio>
  ),
}
