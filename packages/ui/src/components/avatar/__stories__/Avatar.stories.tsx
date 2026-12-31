import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FiCheck, FiCpu, FiStar, FiUsers, FiZap } from 'react-icons/fi'
import Anthony from '@clera/assets/photos/people/anthony-white.jpg'
import Christina from '@clera/assets/photos/people/christina-wocin.jpg'
import Daniela from '@clera/assets/photos/people/daniela-moore.jpg'
import James from '@clera/assets/photos/people/james-carter.jpg'
import Sarah from '@clera/assets/photos/people/sarah-corneli.jpg'
import { Avatar, AvatarGroup } from '..'
import { avatarGroupArgTypes } from './avatarGroupArgTypes'

const urlOf = (image: unknown) =>
  typeof image === 'string' ? image : (image as { src: string }).src

const people = [
  { id: 'daniela', name: 'Daniela Moore', src: urlOf(Daniela) },
  { id: 'james', name: 'James Carter', src: urlOf(James) },
  { id: 'christina', name: 'Christina Wocin', src: urlOf(Christina) },
  { id: 'anthony', name: 'Anthony White', src: urlOf(Anthony) },
  { id: 'sarah', name: 'Sarah Corneli', src: urlOf(Sarah) },
  { id: 'rafael', name: 'Rafael Ortiz' },
  { id: 'mei', name: 'Mei Tanaka' },
]

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const COLORS = [
  'blue',
  'green',
  'lime',
  'magenta',
  'orange',
  'red',
  'teal',
  'violet',
  'yellow',
  'gray',
] as const

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['dev', 'category:content-and-media'],
  parameters: {
    related: [
      {
        title: 'Components/Badge',
        text: 'To show a status next to a name, use a {badge}.',
      },
      {
        title: 'Components/Card',
        text: 'For a profile or summary block, use a {card}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        props: {
          src: {
            [urlOf(Daniela)]: { jsx: '"/avatars/daniela-moore.jpg"' },
          },
          status: { none: null },
          icon: {
            none: null,
            bot: {
              jsx: '<FiCpu />',
              imports: ["import { FiCpu } from 'react-icons/fi'"],
            },
            team: {
              jsx: '<FiUsers />',
              imports: ["import { FiUsers } from 'react-icons/fi'"],
            },
          },
          badge: {
            none: null,
            verified: {
              jsx: '<FiCheck strokeWidth={3} />',
              imports: ["import { FiCheck } from 'react-icons/fi'"],
            },
            star: {
              jsx: '<FiStar />',
              imports: ["import { FiStar } from 'react-icons/fi'"],
            },
            zap: {
              jsx: '<FiZap />',
              imports: ["import { FiZap } from 'react-icons/fi'"],
            },
          },
        },
      },
    },
  },
  argTypes: {
    src: {
      control: 'text',
      description:
        'Image URL. While it loads, and if it fails, the initials or icon show instead.',
      table: { type: { summary: 'string' } },
    },
    alt: {
      control: 'text',
      description:
        'Accessible name of the avatar. Defaults to `name`, so you only need it when the image says more than the name.',
      table: { type: { summary: 'string' } },
    },
    name: {
      control: 'text',
      description:
        'Name of the person or thing. Gives the initials, the default color and the accessible name.',
      table: { type: { summary: 'string' } },
    },
    icon: {
      control: { type: 'inline-radio' },
      options: ['none', 'bot', 'team'],
      mapping: { none: undefined, bot: <FiCpu />, team: <FiUsers /> },
      description:
        'Icon shown instead of the initials, for things like a bot or a team. Without a name or icon, a person icon shows.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      control: { type: 'inline-radio' },
      options: SIZES,
      description:
        '`xs` is 20px, `sm` 24px, `md` 32px, `lg` 40px and `xl` 56px. Inside an `AvatarGroup`, the group size is the default.',
      table: {
        type: { summary: "'xs' | 'sm' | 'md' | 'lg' | 'xl'" },
        defaultValue: { summary: 'md' },
      },
    },
    shape: {
      control: { type: 'inline-radio' },
      options: ['circle', 'square'],
      description:
        '`circle` for people. `square` for teams, projects and organizations.',
      table: {
        type: { summary: "'circle' | 'square'" },
        defaultValue: { summary: 'circle' },
      },
    },
    color: {
      control: { type: 'select' },
      options: COLORS,
      description:
        'Background behind the initials or icon. By default it is picked from `name`, so the same person always gets the same color.',
      table: {
        type: {
          summary:
            "'blue' | 'green' | 'lime' | 'magenta' | 'orange' | 'red' | 'teal' | 'violet' | 'yellow' | 'gray'",
        },
        defaultValue: { summary: 'from name' },
      },
    },
    status: {
      control: { type: 'select' },
      options: ['none', 'online', 'away', 'busy', 'offline'],
      mapping: { none: undefined },
      description:
        'Shows a presence dot in the corner and adds the status to the accessible name.',
      table: {
        type: { summary: "'online' | 'away' | 'busy' | 'offline'" },
      },
    },
    statusLabel: {
      control: 'text',
      description:
        'Text read out for the status, for other languages or wording. Defaults to `Online`, `Away`, `Busy` or `Offline`.',
      table: { type: { summary: 'string' } },
    },
    badge: {
      control: { type: 'inline-radio' },
      options: ['none', 'verified', 'star', 'zap'],
      mapping: {
        none: undefined,
        verified: <FiCheck strokeWidth={3} />,
        star: <FiStar />,
        zap: <FiZap />,
      },
      description:
        'Any icon or element shown in a small circle on a corner, from `react-icons`, `lucide-react` or your own JSX. It takes the place of the status dot, and the status stays in the accessible name.',
      table: { type: { summary: 'ReactNode' } },
    },
    badgeLabel: {
      control: 'text',
      description:
        'Text read out for the badge, added to the accessible name, for example `Verified`.',
      table: { type: { summary: 'string' } },
    },
    badgePlacement: {
      control: { type: 'inline-radio' },
      options: ['bottom-right', 'bottom-left', 'top-right', 'top-left'],
      description: 'Corner for the badge or the status dot.',
      table: {
        type: {
          summary: "'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'",
        },
        defaultValue: { summary: "'bottom-right'" },
      },
    },
    badgeClassName: {
      control: 'text',
      description:
        'Additional classes for the badge or the status dot, for its color, size or offset.',
      table: { type: { summary: 'string' } },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the root element.',
      table: { type: { summary: 'string' } },
    },
  },
  args: {
    name: 'Daniela Moore',
    src: people[0].src,
    size: 'md',
    shape: 'circle',
    status: 'none' as never,
    icon: 'none' as never,
    badge: 'none' as never,
    badgePlacement: 'bottom-right',
  },
}

export default meta
type Story = StoryObj<typeof Avatar>

export const Default: Story = {}

export const Fallbacks: Story = {
  render: args => (
    <div className="flex items-center gap-space-sm">
      <Avatar {...args} name="Daniela Moore" src={people[0].src} />
      <Avatar {...args} name="Rafael Ortiz" src={undefined} />
      <Avatar {...args} name="Mei Tanaka" src="/missing-image.png" />
      <Avatar {...args} name="Assistant" src={undefined} icon={<FiCpu />} />
      <Avatar {...args} name={undefined} src={undefined} aria-label="Guest" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'An image, initials when there is no image, initials again when the image fails to load, a custom icon, and the person icon when there is no name.',
      },
    },
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex items-end gap-space-sm">
      {SIZES.map(size => (
        <Avatar key={size} {...args} size={size} />
      ))}
    </div>
  ),
}

export const Shapes: Story = {
  render: args => (
    <div className="flex items-center gap-space-sm">
      <Avatar {...args} shape="circle" />
      <Avatar
        {...args}
        shape="square"
        name="Design Team"
        src={undefined}
        icon={<FiUsers />}
      />
      <Avatar {...args} shape="square" name="Clera Labs" src={undefined} />
    </div>
  ),
}

export const Colors: Story = {
  render: args => (
    <div className="flex flex-wrap items-center gap-space-sm">
      {COLORS.map(color => (
        <Avatar
          key={color}
          {...args}
          src={undefined}
          name={color}
          color={color}
        />
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Every color pairs a soft background with a strong text color from the accent tokens, so initials stay readable in light and dark themes.',
      },
    },
  },
}

export const Status: Story = {
  render: args => (
    <div className="flex items-center gap-space-md">
      {(['online', 'away', 'busy', 'offline'] as const).map(status => (
        <Avatar key={status} {...args} size="lg" status={status} />
      ))}
    </div>
  ),
}

export const Badge: Story = {
  render: args => (
    <div className="flex items-center gap-space-md">
      <Avatar
        {...args}
        size="lg"
        badge={<FiCheck strokeWidth={3} />}
        badgeLabel="Verified"
        badgeClassName="bg-ds-selected-bold text-ds-inverse"
      />
      <Avatar
        {...args}
        size="lg"
        badge={<FiStar />}
        badgeLabel="Favorite"
        badgeClassName="text-ds-warning"
      />
      <Avatar
        {...args}
        size="lg"
        name="Mei Tanaka"
        src={undefined}
        badge={
          <img src={people[1].src} alt="" className="size-full object-cover" />
        }
        badgeLabel="Invited by James Carter"
        badgeClassName="size-5 p-0"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Pass any icon or element to `badge`. Style it with `badgeClassName`, and give it a `badgeLabel` so screen readers hear it too.',
      },
    },
  },
}

export const BadgePlacement: Story = {
  render: args => (
    <div className="flex items-center gap-space-md">
      {(['bottom-right', 'bottom-left', 'top-right', 'top-left'] as const).map(
        placement => (
          <Avatar
            key={placement}
            {...args}
            size="lg"
            status="online"
            badgePlacement={placement}
          />
        )
      )}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '`badgePlacement` moves the badge or status dot to any corner.',
      },
    },
  },
}

export const Group: StoryObj<typeof AvatarGroup> = {
  render: args => (
    <AvatarGroup {...args}>
      {people.map(({ id, ...person }) => (
        <Avatar key={id} {...person} />
      ))}
    </AvatarGroup>
  ),
  args: {
    size: 'md',
    max: 4,
  },
  argTypes: avatarGroupArgTypes,
  parameters: {
    docs: {
      description: {
        story:
          'Avatars overlap with a ring in the surface color. `size` and `shape` on the group apply to every avatar, and the people past `max` collapse into `+N`.',
      },
    },
  },
}

export const GroupFromItems: StoryObj<typeof AvatarGroup> = {
  render: args => <AvatarGroup {...args} />,
  args: {
    items: people.slice(0, 3),
    total: 28,
    size: 'sm',
  },
  argTypes: avatarGroupArgTypes,
  parameters: {
    docs: {
      description: {
        story:
          'Three people from `items` out of a `total` of 28, so the last avatar reads `+25`.',
      },
    },
  },
}
