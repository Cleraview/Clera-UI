import { forwardRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { FaUser } from 'react-icons/fa'
import { Button, type ButtonProps } from '..'
import {} from '../Button'

const CustomLink = forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>((props, ref) => {
  return (
    <a
      ref={ref}
      {...props}
      className="text-violet-800"
      data-testid="custom-link"
    >
      Custom Link
    </a>
  )
})
CustomLink.displayName = 'CustomLink'

describe('components/Button', () => {
  it('renders contents correctly', () => {
    const element = render(<Button>Click me!</Button>)

    const btn = screen.queryByTestId('btn')

    expect(btn?.textContent).toEqual('Click me!')
    expect(element).toMatchSnapshot()
  })

  it('renders with default props', () => {
    render(<Button>Click Me</Button>)
    const button = screen.getByTestId('btn')
    expect(button).toBeInTheDocument()
    expect(button).toHaveTextContent('Click Me')
    expect(button).not.toBeDisabled()
  })

  it.each([
    ['primary'],
    ['secondary'],
    ['destructive'],
    ['outline'],
    ['outlinePrimary'],
    ['outlineSecondary'],
    ['outlineDestructive'],
    ['ghost'],
  ])('renders with variant %s', variant => {
    render(<Button variant={variant as ButtonProps['variant']}>Test</Button>)
    const button = screen.getByTestId('btn')
    expect(button).toBeInTheDocument()
    expect(button).toHaveTextContent('Test')
  })

  it.each([['sm'], ['md'], ['lg']])('applies size %s', size => {
    render(<Button size={size as ButtonProps['size']}>Sized</Button>)
    const button = screen.getByTestId('btn')
    expect(button).toBeInTheDocument()
  })

  it('applies fullWidth when true', () => {
    render(<Button fullWidth>Wide</Button>)
    const button = screen.getByTestId('btn')
    expect(button.className).toMatch(/w-full/)
  })

  it('renders with left icon', () => {
    render(
      <Button icon={<FaUser />} iconPosition="left">
        Profile
      </Button>
    )
    expect(screen.getByText('Profile')).toBeInTheDocument()
    expect(screen.getByTestId('btn').querySelector('svg')).toBeInTheDocument()
  })

  it('renders with right icon', () => {
    render(
      <Button icon={<FaUser />} iconPosition="right">
        Profile
      </Button>
    )
    expect(screen.getByText('Profile')).toBeInTheDocument()
    const button = screen.getByTestId('btn')
    expect(button.querySelector('svg')).toBeInTheDocument()
  })

  it('renders loading spinner', () => {
    render(<Button loading>Loading</Button>)
    const button = screen.getByTestId('btn')
    const buttonLoadingSpinner = screen.getByTestId('btn-loading-spinner')

    expect(button).toBeDisabled()
    expect(buttonLoadingSpinner).toBeInTheDocument()
  })

  it('disables when `disabled` is passed', () => {
    render(<Button disabled>Blocked</Button>)
    const button = screen.getByTestId('btn')
    expect(button).toBeDisabled()
  })

  it('calls onClick when clicked', () => {
    const onClick = jest.fn()
    render(<Button onClick={onClick}>Click</Button>)
    fireEvent.click(screen.getByTestId('btn'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders as child if `asChild` is true', () => {
    const element = render(
      <Button asChild>
        <CustomLink />
      </Button>
    )

    const link = screen.getByTestId('custom-link')
    expect(link).toBeInTheDocument()
    expect(link).toHaveTextContent('Custom Link')
    expect(element).toMatchSnapshot()
  })

  it('renders a square button with only an icon', () => {
    render(<Button icon={<svg data-testid="icon" />} aria-label="Attach" />)
    const button = screen.getByRole('button', { name: 'Attach' })
    expect(button).toHaveClass('py-1.25', 'px-1.25')
    expect(button.firstElementChild).toHaveClass('min-w-[1lh]', 'min-h-[1lh]')
    expect(button.querySelectorAll('span')).toHaveLength(1)
  })

  describe('as a link', () => {
    it('renders an anchor with the inner layout when href is set', () => {
      render(
        <Button
          href="/start"
          icon={<svg data-testid="arrow" />}
          iconPosition="right"
        >
          Get started
        </Button>
      )
      const link = screen.getByRole('link', { name: 'Get started' })
      expect(link.tagName).toBe('A')
      expect(link).toHaveAttribute('href', '/start')
      expect(link).not.toHaveAttribute('disabled')
      expect(link.firstElementChild).toHaveClass('flex-row-reverse')
      expect(screen.getByTestId('arrow')).toBeInTheDocument()
    })

    it('renders through linkAs and passes target and rel', () => {
      render(
        <Button
          href="/docs"
          linkAs={CustomLink}
          target="_blank"
          rel="noreferrer"
        >
          Docs
        </Button>
      )
      const link = screen.getByTestId('custom-link')
      expect(link).toHaveAttribute('href', '/docs')
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noreferrer')
    })

    it('drops href and marks the link disabled', () => {
      render(
        <Button href="/start" linkAs={CustomLink} disabled>
          Get started
        </Button>
      )
      const link = screen.getByRole('link', { name: 'Get started' })
      expect(link.tagName).toBe('A')
      expect(link).not.toHaveAttribute('href')
      expect(link).toHaveAttribute('aria-disabled', 'true')
      expect(screen.queryByTestId('custom-link')).not.toBeInTheDocument()
    })
  })

  describe('hover fill', () => {
    it('adds the solid fill and the label underline on hover and focus', () => {
      render(
        <Button variant="outlineNeutral" hoverFill="info">
          See what is new
        </Button>
      )
      const button = screen.getByRole('button', { name: 'See what is new' })
      expect(button).toHaveClass(
        'border-ds-default',
        'bg-transparent',
        'hover:bg-ds-info-bold',
        'hover:text-ds-inverse',
        'focus-visible:bg-ds-info-bold',
        'active:bg-ds-info-bold'
      )
      expect(button).not.toHaveClass('active:bg-ds-neutral/40')
      expect(screen.getByText('See what is new')).toHaveClass(
        'group-hover/btn:underline',
        'group-focus-visible/btn:underline'
      )
    })

    it('uses the warning inverse text on a warning fill', () => {
      render(<Button hoverFill="warning">Review</Button>)
      expect(screen.getByRole('button')).toHaveClass(
        'hover:text-ds-warning-inverse'
      )
    })

    it('skips the fill when disabled', () => {
      render(
        <Button variant="outlineNeutral" hoverFill="info" disabled>
          Locked
        </Button>
      )
      expect(screen.getByRole('button')).not.toHaveClass(
        'hover:bg-ds-info-bold'
      )
      expect(screen.getByText('Locked')).not.toHaveClass(
        'group-hover/btn:underline'
      )
    })
  })

  describe('icon tone', () => {
    it('colors the icon and turns it inverse under a fill', () => {
      render(
        <Button
          icon={<svg data-testid="arrow" />}
          iconTone="info"
          hoverFill="info"
          iconClassName="size-5"
        >
          Next
        </Button>
      )
      const icon = screen.getByTestId('arrow').parentElement
      expect(icon).toHaveAttribute('aria-hidden', 'true')
      expect(icon).toHaveClass(
        'text-ds-info',
        'group-hover/btn:text-ds-inverse',
        'group-focus-visible/btn:text-ds-inverse',
        'size-5'
      )
    })

    it('leaves the icon color alone without a tone', () => {
      render(<Button icon={<svg data-testid="arrow" />}>Next</Button>)
      expect(screen.getByTestId('arrow').parentElement).not.toHaveClass(
        'text-ds-info'
      )
    })
  })
})
