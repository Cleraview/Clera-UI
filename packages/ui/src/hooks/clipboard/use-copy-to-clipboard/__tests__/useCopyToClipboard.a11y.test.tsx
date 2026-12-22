import { act, fireEvent, render, screen } from '@testing-library/react'
import { Button } from '@/components/button'
import { axe } from '@/test-utils/axe'
import { useCopyToClipboard } from '..'

beforeEach(() => {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: jest.fn().mockResolvedValue(undefined) },
  })
})

const IconCopy = () => {
  const copy = useCopyToClipboard()
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label="Copy install command"
      {...copy.getButtonProps({ value: 'pnpm add @clera/ui' })}
    />
  )
}

const LabelCopy = () => {
  const copy = useCopyToClipboard({ copiedLabel: 'Copied!' })
  return (
    <Button variant="outlineSecondary" {...copy.getButtonProps({ value: 'x' })}>
      {copy.copied ? 'Copied!' : 'Copy code'}
    </Button>
  )
}

describe('hooks/clipboard/use-copy-to-clipboard accessibility', () => {
  it('has no violations for an icon-only copy button', async () => {
    const { container } = render(<IconCopy />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations for a labelled copy button', async () => {
    const { container } = render(<LabelCopy />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('keeps the name and announces after copying', async () => {
    const { container } = render(<IconCopy />)
    const button = screen.getByRole('button', { name: 'Copy install command' })
    await act(async () => {
      fireEvent.click(button)
    })
    expect(button).toHaveAccessibleName('Copy install command')
    expect(screen.getByRole('status')).toHaveTextContent('Copied')
    expect(await axe(container)).toHaveNoViolations()
  })
})
