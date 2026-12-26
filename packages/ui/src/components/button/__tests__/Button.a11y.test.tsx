import { render, screen } from '@testing-library/react'
import { FiDownload } from 'react-icons/fi'
import { SiDropbox } from 'react-icons/si'
import { Button } from '@/components/button'
import { axe } from '@/test-utils/axe'

describe('components/button accessibility', () => {
  it('has no violations for a text button', async () => {
    const { container } = render(<Button>Export</Button>)
    expect(await axe(container)).toHaveNoViolations()
  })
  it('has no violations for an icon only button with a name', async () => {
    const { container } = render(
      <Button icon={<FiDownload aria-hidden />} aria-label="Download invoice" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
  it('hides the icon so the text names the button', async () => {
    const { container } = render(<Button icon={<SiDropbox />}>Dropbox</Button>)
    expect(screen.getByRole('button', { name: 'Dropbox' })).toBeInTheDocument()
    expect(container.querySelector('svg')?.closest('[aria-hidden]')).not.toBe(
      null
    )
    expect(await axe(container)).toHaveNoViolations()
  })
  it('has no violations for a link button with an icon', async () => {
    const { container } = render(
      <Button
        href="/start"
        variant="outlineNeutral"
        hoverFill="info"
        icon={<FiDownload />}
        iconPosition="right"
        iconTone="info"
      >
        Get started
      </Button>
    )
    expect(
      screen.getByRole('link', { name: 'Get started' })
    ).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
  it('exposes a disabled link as a disabled link without an href', async () => {
    const { container } = render(
      <Button href="/start" disabled>
        Get started
      </Button>
    )
    const link = screen.getByRole('link', { name: 'Get started' })
    expect(link).toHaveAttribute('aria-disabled', 'true')
    expect(link).not.toHaveAttribute('href')
    expect(await axe(container)).toHaveNoViolations()
  })
  it('has no violations for a hover fill button in dark mode', async () => {
    document.documentElement.setAttribute('data-theme', 'dark')
    const { container } = render(
      <Button variant="outlineNeutral" hoverFill="info">
        See what is new
      </Button>
    )
    expect(await axe(container)).toHaveNoViolations()
    document.documentElement.removeAttribute('data-theme')
  })
})
