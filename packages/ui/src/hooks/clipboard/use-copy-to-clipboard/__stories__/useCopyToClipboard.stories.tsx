import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Button } from '@/components/button'
import { useCopyToClipboard } from '..'

const COMMAND = 'pnpm add @clera/ui'
const LINK = 'https://clera.dev/components/button/'

const IconButtonDemo = () => {
  const copy = useCopyToClipboard()
  return (
    <div className="inline-flex items-center gap-space-sm rounded-full border border-ds-default bg-ds-elevation-surface py-space-xs pr-space-xs pl-space-lg font-(family-name:--font-code) text-ds-body-md text-ds-default">
      <span aria-hidden className="text-ds-subtle">
        $
      </span>
      <code>{COMMAND}</code>
      <Button
        variant="ghost"
        size="sm"
        rounded="full"
        aria-label="Copy install command"
        {...copy.getButtonProps({ value: COMMAND })}
      />
    </div>
  )
}

const LabelButtonDemo = () => {
  const copy = useCopyToClipboard({ copiedLabel: 'Link copied' })
  return (
    <Button
      variant="outlineSecondary"
      size="sm"
      {...copy.getButtonProps({ value: LINK })}
    >
      {copy.copied ? 'Link copied' : 'Copy link'}
    </Button>
  )
}

const CustomControlDemo = () => {
  const { copy, copied } = useCopyToClipboard({
    copiedLabel: 'Copied bg-ds-primary-bold',
  })
  return (
    <button
      type="button"
      aria-label="Copy bg-ds-primary-bold"
      onClick={() => copy('bg-ds-primary-bold')}
      className="inline-flex cursor-pointer items-center gap-space-xs rounded-md border border-ds-default px-space-sm py-space-xs font-(family-name:--font-code) text-ds-body-sm text-ds-default hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
    >
      <span aria-hidden className="size-3 rounded-sm bg-ds-primary-bold" />
      {copied ? 'Copied' : 'bg-ds-primary-bold'}
    </button>
  )
}

const meta: Meta = {
  title: 'Hooks/Clipboard/useCopyToClipboard',
  tags: ['dev'],
  parameters: {
    related: [
      {
        title: 'Components/Code Block',
        text: 'For code with a copy button built in, use a {code block}.',
      },
    ],
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj

export const IconButton: Story = {
  render: () => <IconButtonDemo />,
  parameters: {
    docs: {
      description: {
        story:
          'Spread `getButtonProps` onto `Button`. It adds the click handler, the copy icon and its copied and failed states. Name the button with `aria-label`.',
      },
    },
  },
}

export const LabelButton: Story = {
  render: () => <LabelButtonDemo />,
  parameters: {
    docs: {
      description: {
        story:
          'With visible text, read `copied` to swap the label for a moment.',
      },
    },
  },
}

export const CustomControl: Story = {
  render: () => <CustomControlDemo />,
  parameters: {
    docs: {
      description: {
        story:
          'For a control that is not a `Button`, call `copy` yourself. The announcement still happens.',
      },
    },
  },
}
