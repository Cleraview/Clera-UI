import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { action } from 'storybook/actions'
import { FiHeart } from 'react-icons/fi'
import { MdRefresh } from 'react-icons/md'
import { Button } from '@/components/button'
import { useBurst } from '@/hooks/motion/use-burst'
import { cn } from '@/utils/tailwind'
import {
  ANIMATE_PRESETS,
  Animate,
  AnimatedNumber,
  BURST_COLORS,
  Burst,
  RotatingText,
} from '..'
import {
  animatedNumberArgTypes,
  burstArgTypes,
  rotatingTextArgTypes,
} from './animateArgTypes'

const card =
  'flex h-20 w-40 items-center justify-center rounded-md border border-ds-default bg-ds-elevation-surface text-ds-label-md text-ds-default shadow-(--shadow-ds-elevation-raised)'

const childOptions = {
  text: 'Hello there',
  card: <div className={card}>Hello there</div>,
  badge: (
    <span className="rounded-full bg-ds-primary-bold px-space-sm py-0.5 text-ds-label-sm font-semibold text-ds-inverse">
      New
    </span>
  ),
}

const meta: Meta<typeof Animate> = {
  title: 'Components/Animate',
  component: Animate,
  tags: ['dev', 'category:content-and-media'],
  parameters: {
    related: [
      {
        title: 'Hooks/Motion/usePresence',
        text: 'To play exit motion before an element unmounts, use {usePresence}.',
      },
      {
        title: 'Hooks/Motion/useReducedMotion',
        text: 'To respect the reduced motion setting in your own code, use {useReducedMotion}.',
      },
    ],
    layout: 'centered',
    chromatic: { disableSnapshot: true },
    playground: {
      code: {
        imports: [
          "import { useState } from 'react'",
          "import { Button } from '@clera/ui'",
        ],
        hooks: ['const [show, setShow] = useState(true)'],
        bind: { show: 'show' },
        props: {
          children: {
            text: { jsx: 'Hello there' },
            card: {
              jsx: '<div className="rounded-md border p-4">Hello there</div>',
            },
            badge: { jsx: '<span className="rounded-full px-2">New</span>' },
          },
          onExited: {
            off: null,
            on: { jsx: "() => console.log('Exited')" },
          },
        },
        wrap: {
          before: [
            '<>',
            '  <Button onClick={() => setShow(!show)}>Toggle</Button>',
          ],
          after: ['</>'],
        },
      },
    },
  },
  argTypes: {
    show: {
      control: 'boolean',
      description:
        'Whether the content is shown. Turning it off plays the exit animation first and unmounts the content when it ends.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    preset: {
      control: { type: 'select' },
      options: ANIMATE_PRESETS,
      description:
        'The animation. `fade` changes opacity, `scale` grows from slightly smaller, `pop` springs in from half size, and the `slide` presets move in from the named direction. `spin` rotates the content for as long as it is shown, for a running task, and fades out on exit.',
      table: {
        type: {
          summary:
            "'fade' | 'scale' | 'pop' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'spin'",
        },
        defaultValue: { summary: "'fade'" },
      },
    },
    appear: {
      control: 'boolean',
      description:
        'Plays the enter animation on the first render too. Turn it off for content that is already on screen when the page loads.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    asChild: {
      control: 'boolean',
      description:
        'Animates the single child element instead of wrapping it in a `div`. The child must be one element, so pick `card` or `badge` in `children` when you turn it on.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    duration: {
      control: { type: 'number', min: 0, step: 50 },
      description:
        'Animation length in milliseconds. Leave it out to use the motion tokens.',
      table: { type: { summary: 'number' } },
    },
    delay: {
      control: { type: 'number', min: 0, step: 50 },
      description:
        'Wait in milliseconds before the animation starts, for staggered lists.',
      table: { type: { summary: 'number' } },
    },
    onExited: {
      control: { type: 'inline-radio' },
      options: ['off', 'on'],
      mapping: { off: undefined, on: action('onExited') },
      description:
        'Called after the exit animation ends and the content unmounts.',
      table: { type: { summary: '() => void' } },
    },
    children: {
      control: { type: 'inline-radio' },
      options: ['text', 'card', 'badge'],
      mapping: childOptions,
      description: 'The content to animate.',
      table: { type: { summary: 'ReactNode' } },
    },
    className: {
      control: 'text',
      description: 'Additional classes for the element.',
      table: { type: { summary: 'string' } },
    },
  },
  args: {
    show: true,
    preset: 'pop',
    appear: true,
    asChild: false,
    children: 'text' as never,
  },
}

export default meta
type Story = StoryObj<typeof Animate>

const Toggle = ({
  show: showArg = true,
  asChild,
  children,
  className,
  ...args
}: React.ComponentProps<typeof Animate>) => {
  const [source, setSource] = useState(showArg)
  const [show, setShow] = useState(showArg)
  if (showArg !== source) {
    setSource(showArg)
    setShow(showArg)
  }
  return (
    <div className="flex h-40 flex-col items-center gap-space-md">
      <Button size="sm" variant="outlineLight" onClick={() => setShow(!show)}>
        {show ? 'Hide' : 'Show'}
      </Button>
      <Animate
        {...args}
        show={show}
        asChild={asChild}
        className={cn(
          !asChild && typeof children === 'string' && card,
          className
        )}
      >
        {children}
      </Animate>
    </div>
  )
}

export const Default: Story = {
  render: args => <Toggle {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'Toggle the content with the button or the `show` control to see it enter and leave. Every prop is in the controls, including `asChild` with a `card` or `badge` child.',
      },
    },
  },
}

const PresetsDemo = ({
  duration,
  delay,
  appear,
}: React.ComponentProps<typeof Animate>) => {
  const [show, setShow] = useState(true)
  return (
    <div className="flex flex-col items-center gap-space-md">
      <Button size="sm" variant="outlineLight" onClick={() => setShow(!show)}>
        {show ? 'Hide all' : 'Show all'}
      </Button>
      <div className="grid min-h-48 grid-cols-4 gap-space-sm">
        {ANIMATE_PRESETS.filter(preset => preset !== 'spin').map(preset => (
          <Animate
            key={preset}
            preset={preset}
            show={show}
            duration={duration}
            delay={delay}
            appear={appear}
            className={card}
          >
            {preset}
          </Animate>
        ))}
      </div>
    </div>
  )
}

export const Presets: Story = {
  render: args => <PresetsDemo {...args} />,
  parameters: {
    controls: { include: ['duration', 'delay', 'appear'] },
    docs: {
      description: {
        story:
          'Every preset side by side. Exits are shorter than entrances and use an accelerating curve, so leaving content gets out of the way quickly.',
      },
    },
  },
}

const SpinDemo = () => {
  const [running, setRunning] = useState(false)
  const run = () => {
    setRunning(true)
    setTimeout(() => setRunning(false), 1500)
  }
  return (
    <Button
      size="sm"
      variant="outlineLight"
      disabled={running}
      onClick={run}
      icon={
        running ? (
          <Animate asChild preset="spin">
            <MdRefresh aria-hidden className="size-4" />
          </Animate>
        ) : (
          <MdRefresh aria-hidden className="size-4" />
        )
      }
    >
      {running ? 'Checking' : 'Run again'}
    </Button>
  )
}

export const Spin: Story = {
  render: () => <SpinDemo />,
  parameters: {
    controls: { disable: true },
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story:
          'The `spin` preset rotates its content for as long as it is shown. Use it on an icon while a task runs and change the label too, because reduced motion turns the rotation off.',
      },
    },
  },
}

const StaggerDemo = ({
  preset = 'slide-up',
  duration,
}: React.ComponentProps<typeof Animate>) => {
  const [round, setRound] = useState(0)
  return (
    <div className="flex flex-col items-center gap-space-md">
      <Button
        size="sm"
        variant="outlineLight"
        onClick={() => setRound(round + 1)}
      >
        Replay
      </Button>
      <ul key={round} className="flex w-60 flex-col gap-space-xs">
        {['Design review', 'Release notes', 'Team lunch', 'Retro'].map(
          (item, index) => (
            <Animate
              key={item}
              asChild
              preset={preset}
              duration={duration}
              delay={index * 60}
            >
              <li className="rounded-md border border-ds-default px-space-sm py-space-xs text-ds-body-md text-ds-default">
                {item}
              </li>
            </Animate>
          )
        )}
      </ul>
    </div>
  )
}

export const Staggered: Story = {
  render: args => <StaggerDemo {...args} />,
  args: { preset: 'slide-up' },
  parameters: {
    controls: { include: ['preset', 'duration'] },
    docs: {
      description: {
        story:
          '`asChild` animates each list item without an extra wrapper, and a growing `delay` makes them arrive one after another.',
      },
    },
  },
}

const formats = {
  plain: undefined,
  thousands: (next: number) => next.toLocaleString('en'),
  compact: (next: number) =>
    new Intl.NumberFormat('en', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(next),
}

const CounterDemo = ({
  value: start = 1280,
  format,
  className,
}: React.ComponentProps<typeof AnimatedNumber>) => {
  const [source, setSource] = useState(start)
  const [value, setValue] = useState(start)
  if (start !== source) {
    setSource(start)
    setValue(start)
  }
  return (
    <div className="flex items-center gap-space-md">
      <Button
        size="sm"
        variant="outlineLight"
        onClick={() => setValue(value - 7)}
      >
        Less
      </Button>
      <AnimatedNumber
        value={value}
        format={format}
        className={cn(
          'min-w-20 justify-center text-ds-heading-lg font-semibold text-ds-default',
          className
        )}
      />
      <Button
        size="sm"
        variant="outlineLight"
        onClick={() => setValue(value + 7)}
      >
        More
      </Button>
    </div>
  )
}

export const RollingNumber: StoryObj<typeof AnimatedNumber> = {
  render: args => <CounterDemo {...args} />,
  argTypes: {
    ...animatedNumberArgTypes,
    value: { ...animatedNumberArgTypes.value, control: 'number' },
    format: {
      ...animatedNumberArgTypes.format,
      control: { type: 'inline-radio' },
      options: ['plain', 'thousands', 'compact'],
      mapping: formats,
    },
    className: { ...animatedNumberArgTypes.className, control: 'text' },
  },
  args: { value: 1280, format: 'thousands' as never },
  parameters: {
    controls: { include: ['value', 'format', 'className'] },
    docs: {
      description: {
        story:
          '`AnimatedNumber` rolls the new value up when it grows and down when it shrinks. `format` turns the number into text, for example with thousands separators or a compact `1.3K`. Set a new `value` in the controls or use the buttons.',
      },
    },
  },
}

const RotatingDemo = (args: React.ComponentProps<typeof RotatingText>) => {
  const [run, setRun] = useState(0)
  return (
    <div className="flex flex-col items-start gap-space-lg">
      <h2 className="text-ds-heading-2xl text-ds-default">
        Ship it <RotatingText key={run} {...args} className="text-ds-primary" />
      </h2>
      <Button
        variant="outlineSecondary"
        size="sm"
        icon={<MdRefresh />}
        onClick={() => setRun(current => current + 1)}
      >
        Replay
      </Button>
    </div>
  )
}

export const RotatingWords: StoryObj<typeof RotatingText> = {
  render: args => <RotatingDemo {...args} />,
  argTypes: {
    ...rotatingTextArgTypes,
    words: { ...rotatingTextArgTypes.words, control: 'object' },
    interval: { ...rotatingTextArgTypes.interval, control: 'number' },
    duration: { ...rotatingTextArgTypes.duration, control: 'number' },
    loop: { ...rotatingTextArgTypes.loop, control: 'boolean' },
    fit: { ...rotatingTextArgTypes.fit, control: 'boolean' },
    align: {
      ...rotatingTextArgTypes.align,
      control: { type: 'inline-radio' },
      options: ['start', 'center', 'end'],
    },
    playing: { ...rotatingTextArgTypes.playing, control: 'boolean' },
    label: { ...rotatingTextArgTypes.label, control: 'text' },
  },
  args: {
    words: ['fast.', 'themed.', 'consistent.', 'accessible.'],
    interval: 2000,
    duration: 650,
    loop: false,
    playing: true,
  },
  parameters: {
    controls: {
      include: [
        'words',
        'interval',
        'duration',
        'loop',
        'fit',
        'align',
        'playing',
        'label',
      ],
    },
    docs: {
      description: {
        story:
          '`RotatingText` rolls a list of words up like a slot machine and stops on the last one, or starts over from the first with `loop`. Screen readers hear only the final phrase. Change `key` to play it again, for example when the heading scrolls back into view.',
      },
    },
  },
}

const LikeDemo = (burstProps: React.ComponentProps<typeof Burst>) => {
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(41)
  const burst = useBurst()
  const toggle = () => {
    if (!liked) burst.fire()
    setLiked(!liked)
    setCount(count + (liked ? -1 : 1))
  }
  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={`Like, ${count}`}
      onClick={toggle}
      className={cn(
        'inline-flex cursor-pointer items-center gap-space-xs rounded-full px-space-sm py-space-xs text-ds-label-md font-semibold',
        liked ? 'text-ds-destructive' : 'text-ds-subtle'
      )}
    >
      <span className="relative inline-flex size-5">
        <FiHeart
          key={burst.count}
          aria-hidden="true"
          className={cn(
            'size-full',
            liked && 'fill-current',
            burst.playing && 'animate-ds-react'
          )}
        />
        {burst.playing && (
          <Burst key={`burst-${burst.count}`} {...burstProps} />
        )}
      </span>
      <AnimatedNumber aria-hidden="true" value={count} />
    </button>
  )
}

const palettes = {
  confetti: BURST_COLORS,
  hearts: [
    'var(--background-color-ds-destructive-bold)',
    'var(--background-color-ds-warning-bold)',
  ],
  brand: [
    'var(--background-color-ds-primary-bold)',
    'var(--background-color-ds-info-bold)',
  ],
}

export const LikeButton: StoryObj<typeof Burst> = {
  render: args => <LikeDemo {...args} />,
  argTypes: {
    ...burstArgTypes,
    particles: {
      ...burstArgTypes.particles,
      control: { type: 'range', min: 3, max: 16 },
    },
    distance: {
      ...burstArgTypes.distance,
      control: { type: 'range', min: 8, max: 40 },
    },
    colors: {
      ...burstArgTypes.colors,
      control: { type: 'inline-radio' },
      options: ['confetti', 'hearts', 'brand'],
      mapping: palettes,
    },
    ring: { ...burstArgTypes.ring, control: 'boolean' },
    className: { ...burstArgTypes.className, control: 'text' },
  },
  args: {
    particles: 8,
    distance: 18,
    colors: 'confetti' as never,
    ring: true,
  },
  parameters: {
    controls: {
      include: ['particles', 'distance', 'colors', 'ring', 'className'],
    },
    docs: {
      description: {
        story:
          'A like button built from `useBurst`, `Burst` and `AnimatedNumber`. The heart pops with the `animate-ds-react` class, a ring and confetti dots fly out, and the count rolls. Tune the burst in the controls.',
      },
    },
  },
}
