import type { ArgTypes } from '@storybook/nextjs-vite'
import type {
  BubbleAudioProps,
  BubbleFileProps,
  BubbleImageProps,
  BubbleLinkPreviewProps,
  BubbleQuoteProps,
  BubbleVideoProps,
} from '..'

const text = (description: string, defaultValue?: string) => ({
  control: 'text' as const,
  description,
  table: {
    type: { summary: 'string' },
    defaultValue: { summary: defaultValue ?? '-' },
  },
})

const node = (description: string) => ({
  control: false as const,
  description,
  table: { type: { summary: 'ReactNode' }, defaultValue: { summary: '-' } },
})

export const imageArgTypes: Partial<ArgTypes<BubbleImageProps>> = {
  images: {
    control: false,
    description:
      'Photos to show, each with a `src` and an `alt`. One shows large, two to four share a grid.',
    table: {
      type: { summary: '{ src: string, alt: string }[]' },
      defaultValue: { summary: '-' },
    },
    type: { name: 'other', value: '', required: true },
  },
  caption: node('Text under the photos.'),
  max: {
    control: { type: 'number', min: 1, max: 4 },
    description:
      'How many tiles show, up to four. The last one counts the rest.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '4' } },
  },
  moreLabel: {
    control: false,
    description: 'Text read out for the hidden photos.',
    table: {
      type: { summary: '(count: number) => string' },
      defaultValue: { summary: '"N more photos"' },
    },
  },
  icons: {
    control: false,
    description:
      'Your own icon for the view hint that shows when a clickable tile is hovered or focused.',
    table: {
      type: { summary: '{ view?: ReactNode }' },
      defaultValue: { summary: '<FiMaximize2 />' },
    },
  },
  onImageClick: {
    control: false,
    description:
      'Makes each tile a button, for example to open a viewer. Tiles then zoom in a little, dim and show a view icon on hover or keyboard focus.',
    table: {
      type: { summary: '(index: number) => void' },
      defaultValue: { summary: '-' },
    },
  },
}

export const audioArgTypes: Partial<ArgTypes<BubbleAudioProps>> = {
  src: {
    ...text('Audio URL.'),
    type: { name: 'string', required: true },
  },
  duration: {
    control: 'number',
    description:
      'Length in seconds, shown before playback. Read from the file when left out.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '-' } },
  },
  waveform: {
    control: false,
    description:
      'Bar levels from 0 to 1. Without it a waveform is drawn from `src`.',
    table: { type: { summary: 'number[]' }, defaultValue: { summary: '-' } },
  },
  icons: {
    control: false,
    description: 'Your own play, pause and stop icons.',
    table: {
      type: {
        summary: '{ play?: ReactNode, pause?: ReactNode, stop?: ReactNode }',
      },
      defaultValue: { summary: '-' },
    },
  },
  showStop: {
    control: 'boolean',
    description:
      'Shows a stop button once playback starts. It stops and goes back to the beginning.',
    table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
  },
  stopLabel: text('Name of the stop button.', 'Stop'),
  label: text('Accessible name of the player.', 'Voice message'),
  playLabel: text('Name of the play button.', 'Play'),
  pauseLabel: text('Name of the pause button.', 'Pause'),
  seekLabel: text('Name of the waveform slider.', 'Seek'),
  rateLabel: text('Name of the speed button.', 'Playback speed'),
}

export const videoArgTypes: Partial<ArgTypes<BubbleVideoProps>> = {
  src: text('Video URL. Plays inline after the play button.'),
  poster: text('Image shown before playback.'),
  caption: node('Text under the video.'),
  duration: {
    control: 'number',
    description: 'Length in seconds, shown on the poster.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '-' } },
  },
  icons: {
    control: false,
    description: 'Your own play icon.',
    table: {
      type: { summary: '{ play?: ReactNode }' },
      defaultValue: { summary: '-' },
    },
  },
  label: text('Accessible name of the video.', 'Video'),
  playLabel: text('Name of the play button.', 'Play video'),
  onPlay: {
    control: false,
    description: 'Replaces inline playback, for example to open a viewer.',
    table: { type: { summary: '() => void' }, defaultValue: { summary: '-' } },
  },
}

export const fileArgTypes: Partial<ArgTypes<BubbleFileProps>> = {
  name: {
    ...text('File name. Its extension picks the icon and the type label.'),
    type: { name: 'string', required: true },
  },
  size: {
    control: 'number',
    description: 'Size in bytes, shown like `2.3 MB`.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '-' } },
  },
  type: text('MIME type, used for the icon when the name has no extension.'),
  href: text('Download URL. Shows a download button.'),
  icons: {
    control: false,
    description:
      'Your own file icon, in place of the one picked from the type, and download icon.',
    table: {
      type: { summary: '{ file?: ReactNode, download?: ReactNode }' },
      defaultValue: { summary: '-' },
    },
  },
  downloadLabel: text('Start of the download button name.', 'Download'),
}

export const linkArgTypes: Partial<ArgTypes<BubbleLinkPreviewProps>> = {
  href: {
    ...text('Link URL. Opens in a new tab.'),
    type: { name: 'string', required: true },
  },
  title: {
    ...node('Page title.'),
    type: { name: 'other', value: '', required: true },
  },
  description: node('Short page description.'),
  siteName: node('Site name shown above the title.'),
  icon: node('Icon or favicon shown before the site name.'),
  image: text('Preview image URL.'),
}

export const quoteArgTypes: Partial<ArgTypes<BubbleQuoteProps>> = {
  author: node('Name of the person being quoted.'),
  icon: node('Icon shown before the author, like a reply arrow.'),
  children: {
    ...node('Quoted text, cut to two lines.'),
    type: { name: 'other', value: '', required: true },
  },
  onClick: {
    control: false,
    description:
      'Makes the quote a button, for example to jump to the original.',
    table: { type: { summary: '() => void' }, defaultValue: { summary: '-' } },
  },
}
