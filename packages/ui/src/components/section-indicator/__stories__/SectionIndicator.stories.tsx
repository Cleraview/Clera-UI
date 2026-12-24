import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  SECTION_INDICATOR_COLORS,
  SectionIndicator,
  type SectionIndicatorProps,
} from '..'

const SECTIONS = [
  { id: 'overview', title: 'Overview', fill: 'bg-ds-elevation-surface' },
  { id: 'features', title: 'Features', fill: 'bg-ds-elevation-surface-sunken' },
  { id: 'pricing', title: 'Pricing', fill: 'bg-ds-elevation-surface' },
  { id: 'faq', title: 'Questions', fill: 'bg-ds-elevation-surface-sunken' },
  { id: 'contact', title: 'Contact', fill: 'bg-ds-elevation-surface' },
]

const LongPage: React.FC<SectionIndicatorProps> = args => (
  <div>
    {SECTIONS.map(section => (
      <section
        key={section.id}
        id={section.id}
        aria-labelledby={`${section.id}-title`}
        className={`flex min-h-[90vh] items-center justify-center ${section.fill}`}
      >
        <h2
          id={`${section.id}-title`}
          className="text-heading-2xl text-ds-default"
        >
          {section.title}
        </h2>
      </section>
    ))}
    <SectionIndicator {...args} />
  </div>
)

const meta: Meta<typeof SectionIndicator> = {
  title: 'Components/Section Indicator',
  component: SectionIndicator,
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '480px' } },
    chromatic: { disableSnapshot: true },
  },
  tags: ['dev', 'category:navigation'],
  args: {
    sections: SECTIONS.map(section => ({ target: section.id })),
    side: 'left',
    line: 0.5,
    zone: 0.35,
  },
  argTypes: {
    sections: {
      control: 'object',
      description:
        'One entry per section, in page order. `target` is the id of the section element and `color` picks its solid color. Sections without a color take the next one from the palette.',
      table: {
        type: {
          summary: '{ target: string; color?: SectionIndicatorColor }[]',
        },
        defaultValue: { summary: '-' },
      },
    },
    side: {
      control: 'inline-radio',
      options: ['left', 'right'],
      description: 'Edge of the viewport the rail sits on.',
      table: {
        type: { summary: "'left' | 'right'" },
        defaultValue: { summary: 'left' },
      },
    },
    line: {
      control: { type: 'range', min: 0.1, max: 0.9, step: 0.05 },
      description:
        'Where a section counts as current, as a fraction of the viewport height from the top.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0.5' },
      },
    },
    zone: {
      control: { type: 'range', min: 0.1, max: 0.8, step: 0.05 },
      description:
        'How much of the viewport height the next section travels while the dot stretches toward it.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0.35' },
      },
    },
    className: {
      control: 'text',
      description:
        'Extra classes for the rail, for example to hide it on small screens.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '-' },
      },
    },
  },
  render: args => <LongPage {...args} />,
}

export default meta
type Story = StoryObj<typeof SectionIndicator>

export const Default: Story = {}

export const CustomColors: Story = {
  args: {
    sections: SECTIONS.map((section, index) => ({
      target: section.id,
      color: SECTION_INDICATOR_COLORS[(index * 3) % 9],
    })),
  },
}

export const RightSide: Story = {
  args: { side: 'right' },
}
