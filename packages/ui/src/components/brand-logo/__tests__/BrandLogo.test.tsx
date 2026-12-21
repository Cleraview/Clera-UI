import { render, screen } from '@testing-library/react'
import { BrandLogo } from '..'

describe('components/BrandLogo', () => {
  it('it should render the component and match snapshot', () => {
    const element = render(<BrandLogo />)

    expect(element).toMatchSnapshot()
  })

  it('names the home link by its destination', () => {
    render(<BrandLogo variant="console" />)
    expect(
      screen.getByRole('link', { name: 'Clera Console home' })
    ).toHaveAttribute('href', '/')
  })

  it('uses a custom aria-label', () => {
    render(<BrandLogo aria-label="Acme home" />)
    expect(screen.getByRole('link', { name: 'Acme home' })).toBeInTheDocument()
  })
})
