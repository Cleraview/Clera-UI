import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import {
  FiCircle,
  FiEdit3,
  FiHash,
  FiMousePointer,
  FiSquare,
  FiType,
  FiAlignCenter,
  FiAlignLeft,
  FiAlignRight,
  FiBold,
  FiGrid,
  FiItalic,
  FiMaximize,
  FiMinus,
  FiMoon,
  FiPlus,
  FiRotateCcw,
  FiUnderline,
} from 'react-icons/fi'
import { Select } from '@/components/form/select'
import { Toolbar } from '..'
import type { ToolbarPlacement, ToolbarProps } from '..'

const PLACEMENTS: ToolbarPlacement[] = [
  'top-start',
  'top-center',
  'top-end',
  'left',
  'right',
  'bottom-start',
  'bottom-center',
  'bottom-end',
]

const PLACEMENT_OPTIONS = PLACEMENTS.map(placement => ({
  value: placement,
  label: placement,
}))

const ZoomControls = () => {
  const [zoom, setZoom] = useState(100)
  return (
    <>
      <Toolbar.Button
        icon={<FiMinus />}
        label="Zoom out"
        shortcut="-"
        disabled={zoom <= 25}
        onClick={() => setZoom(current => current - 25)}
      />
      <Toolbar.Button
        label="Reset zoom"
        className="min-w-14 tabular-nums"
        onClick={() => setZoom(100)}
      >
        {zoom}%
      </Toolbar.Button>
      <Toolbar.Button
        icon={<FiPlus />}
        label="Zoom in"
        shortcut="="
        disabled={zoom >= 200}
        onClick={() => setZoom(current => current + 25)}
      />
    </>
  )
}

const CanvasToolbar = (props: ToolbarProps) => (
  <Toolbar aria-label="Canvas" {...props}>
    <ZoomControls />
    <Toolbar.Separator />
    <Toolbar.Toggle icon={<FiGrid />} label="Grid" shortcut="G" />
    <Toolbar.Toggle icon={<FiMoon />} label="Dark theme" />
    <Toolbar.Separator />
    <Toolbar.Button icon={<FiRotateCcw />} label="Reset" />
    <Toolbar.Button icon={<FiMaximize />} label="Fullscreen" shortcut="F" />
  </Toolbar>
)

const FormattingToolbar = (props: ToolbarProps) => (
  <Toolbar aria-label="Formatting" {...props}>
    <Toolbar.ToggleGroup type="multiple" aria-label="Text style">
      <Toolbar.ToggleItem
        value="bold"
        icon={<FiBold />}
        label="Bold"
        shortcut="⌘B"
      />
      <Toolbar.ToggleItem
        value="italic"
        icon={<FiItalic />}
        label="Italic"
        shortcut="⌘I"
      />
      <Toolbar.ToggleItem
        value="underline"
        icon={<FiUnderline />}
        label="Underline"
        shortcut="⌘U"
      />
    </Toolbar.ToggleGroup>
    <Toolbar.Separator />
    <Toolbar.ToggleGroup
      type="single"
      aria-label="Text alignment"
      defaultValue="left"
    >
      <Toolbar.ToggleItem
        value="left"
        icon={<FiAlignLeft />}
        label="Align left"
      />
      <Toolbar.ToggleItem
        value="center"
        icon={<FiAlignCenter />}
        label="Align center"
      />
      <Toolbar.ToggleItem
        value="right"
        icon={<FiAlignRight />}
        label="Align right"
      />
    </Toolbar.ToggleGroup>
  </Toolbar>
)

const SHAPES = [
  { value: 'rectangle', label: 'Rectangle', icon: FiSquare, shortcut: 'R' },
  { value: 'ellipse', label: 'Ellipse', icon: FiCircle, shortcut: 'O' },
  { value: 'line', label: 'Line', icon: FiMinus, shortcut: 'L' },
]

const ZOOM_ITEMS = [
  { value: 'in', label: 'Zoom in', shortcut: '=' },
  { value: 'out', label: 'Zoom out', shortcut: '-' },
  { type: 'separator' as const },
  { value: 'fit', label: 'Zoom to fit', shortcut: '⇧1' },
  { value: 'reset', label: 'Zoom to 100%', shortcut: '⇧0' },
]

const ZOOM_STEPS: Record<string, (zoom: number) => number> = {
  in: zoom => Math.min(zoom + 25, 200),
  out: zoom => Math.max(zoom - 25, 25),
  fit: () => 75,
  reset: () => 100,
}

const DesignToolbar = (props: ToolbarProps) => {
  const [tool, setTool] = useState('move')
  const [shape, setShape] = useState(SHAPES[0])
  const [zoom, setZoom] = useState(100)
  const ShapeIcon = shape.icon
  const pickShape = (value: string) => {
    const nextShape = SHAPES.find(option => option.value === value)
    if (!nextShape) return
    setShape(nextShape)
    setTool('shape')
  }
  return (
    <Toolbar aria-label="Design tools" radius="full" {...props}>
      <Toolbar.ToggleGroup
        type="single"
        aria-label="Tool"
        value={tool}
        onValueChange={value => value && setTool(value)}
      >
        <Toolbar.ToggleItem
          value="move"
          icon={<FiMousePointer />}
          label="Move"
          shortcut="V"
        />
        <Toolbar.ToggleItem
          value="frame"
          icon={<FiHash />}
          label="Frame"
          shortcut="F"
        />
        <Toolbar.ToggleItem
          value="shape"
          icon={<ShapeIcon />}
          label={shape.label}
          shortcut={shape.shortcut}
        />
      </Toolbar.ToggleGroup>
      <Toolbar.Menu
        label="Shape tools"
        items={SHAPES}
        onSelect={pickShape}
        className="-ml-1 min-w-5 px-0.5"
      />
      <Toolbar.ToggleGroup
        type="single"
        aria-label="Drawing tool"
        value={tool}
        onValueChange={value => value && setTool(value)}
      >
        <Toolbar.ToggleItem
          value="pen"
          icon={<FiEdit3 />}
          label="Pen"
          shortcut="P"
        />
        <Toolbar.ToggleItem
          value="text"
          icon={<FiType />}
          label="Text"
          shortcut="T"
        />
      </Toolbar.ToggleGroup>
      <Toolbar.Separator />
      <Toolbar.Menu
        label="Zoom"
        items={ZOOM_ITEMS}
        align="end"
        onSelect={value => setZoom(ZOOM_STEPS[value] ?? (current => current))}
        className="tabular-nums"
      >
        {zoom}%
      </Toolbar.Menu>
    </Toolbar>
  )
}

const Frame = ({ children }: { children: React.ReactNode }) => (
  <div className="relative h-64 w-[560px] max-w-full rounded-md border border-dashed border-ds-default">
    {children}
  </div>
)

const meta: Meta<typeof Toolbar> = {
  title: 'Components/Toolbar',
  component: Toolbar,
  tags: ['category:forms-and-inputs'],
  decorators: [
    Story => (
      <div className="flex w-full justify-center py-space-md">
        <Story />
      </div>
    ),
  ],
  parameters: {
    related: [
      {
        title: 'Components/Button',
        text: 'For a single action on its own, use a {button}.',
      },
      {
        title: 'Components/Navigation/Tabs',
        text: 'To switch between views, use {tabs}.',
      },
    ],
    layout: 'centered',
    playground: {
      code: {
        children: [
          '<Toolbar.Button icon={<FiMinus />} label="Zoom out" shortcut="-" />',
          '<Toolbar.Button label="Reset zoom">100%</Toolbar.Button>',
          '<Toolbar.Button icon={<FiPlus />} label="Zoom in" shortcut="=" />',
          '<Toolbar.Separator />',
          '<Toolbar.Toggle icon={<FiGrid />} label="Grid" shortcut="G" />',
          '<Toolbar.Toggle icon={<FiMoon />} label="Dark theme" />',
          '<Toolbar.Separator />',
          '<Toolbar.Button icon={<FiRotateCcw />} label="Reset" />',
          '<Toolbar.Button icon={<FiMaximize />} label="Fullscreen" shortcut="F" />',
        ],
      },
    },
  },
  argTypes: {
    'aria-label': {
      control: 'text',
      description:
        'Names the toolbar for screen readers. Use `aria-labelledby` instead when a visible heading names it.',
      table: { type: { summary: 'string' } },
    },
    variant: {
      control: { type: 'inline-radio' },
      options: ['floating', 'outline', 'plain'],
      description:
        '`floating` raises the toolbar with a shadow for use over content. `outline` draws a border on the page surface. `plain` has no container, for toolbars inside a header.',
      table: {
        type: { summary: "'floating' | 'outline' | 'plain'" },
        defaultValue: { summary: 'floating' },
      },
    },
    radius: {
      control: { type: 'inline-radio' },
      options: ['none', 'md', 'full'],
      description:
        'Corner shape of the container. The buttons inside follow it.',
      table: {
        type: { summary: "'none' | 'md' | 'full'" },
        defaultValue: { summary: 'md' },
      },
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md'],
      description: 'Buttons are 28px at `sm` and 32px at `md`.',
      table: {
        type: { summary: "'sm' | 'md'" },
        defaultValue: { summary: 'md' },
      },
    },
    orientation: {
      control: { type: 'inline-radio' },
      options: ['horizontal', 'vertical'],
      description:
        'Direction of the items and of the arrow keys. `left` and `right` placements are always vertical.',
      table: {
        type: { summary: "'horizontal' | 'vertical'" },
        defaultValue: { summary: 'horizontal' },
      },
    },
    placement: {
      control: { type: 'select' },
      options: ['inline', ...PLACEMENTS],
      description:
        '`inline` keeps the toolbar in the flow. Any other value pins it to that edge of the nearest positioned parent.',
      table: {
        type: {
          summary:
            "'inline' | 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end' | 'left' | 'right'",
        },
        defaultValue: { summary: 'inline' },
      },
    },
    loop: {
      control: 'boolean',
      description:
        'Wrap focus from the last item to the first with the arrow keys.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    dir: {
      control: { type: 'inline-radio' },
      options: ['ltr', 'rtl'],
      description:
        'Reading direction. In `rtl` the arrow keys follow the visual order.',
      table: { type: { summary: "'ltr' | 'rtl'" } },
    },
    className: {
      control: 'text',
      description: 'Additional className applied to the toolbar.',
      table: { type: { summary: 'string' } },
    },
    children: { table: { disable: true } },
  },
  args: {
    'aria-label': 'Canvas',
    variant: 'floating',
    radius: 'md',
    size: 'md',
    orientation: 'horizontal',
    placement: 'inline',
  },
  render: args => <CanvasToolbar {...args} />,
}

export default meta
type Story = StoryObj<typeof Toolbar>

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A floating toolbar with buttons, toggles and separators. Tab reaches it once and the arrow keys move inside.',
      },
    },
  },
}

export const Variants: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-space-lg">
      <CanvasToolbar {...args} variant="floating" />
      <CanvasToolbar {...args} variant="outline" />
      <CanvasToolbar {...args} variant="plain" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The `floating`, `outline` and `plain` containers.',
      },
    },
  },
}

export const Radius: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-space-lg">
      <CanvasToolbar {...args} radius="none" />
      <CanvasToolbar {...args} radius="md" />
      <CanvasToolbar {...args} radius="full" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Square, rounded and pill corners. The buttons follow the container.',
      },
    },
  },
}

export const Sizes: Story = {
  render: args => (
    <div className="flex flex-col items-center gap-space-lg">
      <CanvasToolbar {...args} size="sm" />
      <CanvasToolbar {...args} size="md" />
    </div>
  ),
  parameters: {
    docs: {
      description: { story: 'The `sm` and `md` sizes. `md` is the default.' },
    },
  },
}

export const ToggleGroups: Story = {
  render: args => <FormattingToolbar {...args} aria-label="Formatting" />,
  parameters: {
    docs: {
      description: {
        story:
          'A `multiple` group for styles that stack and a `single` group for a choice of one.',
      },
    },
  },
}

export const WithMenus: Story = {
  render: args => <DesignToolbar {...args} aria-label="Design tools" />,
  parameters: {
    docs: {
      description: {
        story:
          'A design tool bar with a menu next to the shape tool and a zoom menu. Picking a shape swaps the icon and selects the tool.',
      },
    },
  },
}

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  parameters: {
    docs: {
      description: {
        story:
          'A vertical toolbar. The up and down arrows move between items and tooltips open to the side.',
      },
    },
  },
}

export const Placement: Story = {
  render: args => {
    const [placement, setPlacement] =
      useState<ToolbarPlacement>('bottom-center')
    return (
      <div className="flex flex-col items-center gap-space-md">
        <div className="w-56">
          <Select
            label="Placement"
            inputSize="sm"
            options={PLACEMENT_OPTIONS}
            value={placement}
            onChange={value => setPlacement(value as ToolbarPlacement)}
          />
        </div>
        <Frame>
          <Toolbar
            {...args}
            aria-label="Canvas"
            placement={placement}
            radius="full"
            size="sm"
          >
            <ZoomControls />
            <Toolbar.Separator />
            <Toolbar.Toggle icon={<FiGrid />} label="Grid" shortcut="G" />
          </Toolbar>
        </Frame>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pin the toolbar to any edge or corner of a positioned parent. Side placements turn vertical.',
      },
    },
  },
}

export const WithText: Story = {
  render: args => (
    <Toolbar {...args} aria-label="Document" variant="outline">
      <Toolbar.Button>Undo</Toolbar.Button>
      <Toolbar.Button>Redo</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Toggle defaultPressed>Preview</Toolbar.Toggle>
      <Toolbar.Separator />
      <Toolbar.Link href="#help">Help</Toolbar.Link>
    </Toolbar>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Buttons, toggles and links with visible text. Text items do not need a `label`.',
      },
    },
  },
}

export const Playground: Story = {}
