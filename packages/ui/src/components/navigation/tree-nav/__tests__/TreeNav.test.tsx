import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TreeNav } from '..'
import { findTrail, normalizeHref } from '../utils'
import { sections } from '../__stories__/treeNavSample'

describe('components/TreeNav', () => {
  it('renders a labelled navigation with section headings', () => {
    render(<TreeNav sections={sections} aria-label="Documentation" />)
    expect(
      screen.getByRole('navigation', { name: 'Documentation' })
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Foundations' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
  })

  it('marks the current page and opens its branch', () => {
    render(
      <TreeNav sections={sections} currentHref="/components/form/switch" />
    )
    expect(screen.getByRole('link', { name: /Switch/ })).toHaveAttribute(
      'aria-current',
      'page'
    )
    expect(screen.getByRole('button', { name: 'Form' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
    expect(screen.getByRole('link', { name: 'Overview' })).not.toHaveAttribute(
      'aria-current'
    )
  })

  it('keeps branches closed when they hold no current page', () => {
    render(<TreeNav sections={sections} currentHref="/overview/" />)
    expect(screen.queryByRole('link', { name: 'Palette' })).toBeNull()
    expect(
      screen.getByRole('button', { name: 'Show Color pages' })
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('toggles a branch from its chevron while the label stays a link', async () => {
    const user = userEvent.setup()
    render(<TreeNav sections={sections} />)
    expect(screen.getByRole('link', { name: 'Color' })).toHaveAttribute(
      'href',
      '/foundations/color/'
    )
    await user.click(screen.getByRole('button', { name: 'Show Color pages' }))
    expect(screen.getByRole('link', { name: 'Palette' })).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Hide Color pages' }))
    expect(screen.queryByRole('link', { name: 'Palette' })).toBeNull()
  })

  it('toggles a parent without a live page from anywhere on its row', async () => {
    const user = userEvent.setup()
    render(
      <TreeNav
        sections={[
          {
            id: 'docs',
            items: [
              {
                id: 'border',
                label: 'Border',
                href: '/border/',
                disabled: true,
                children: [{ id: 'width', label: 'Width', href: '/width/' }],
              },
            ],
          },
        ]}
      />
    )
    const row = screen.getByRole('button', { name: /Border/ })
    expect(row).toHaveTextContent('coming soon')
    await user.click(row)
    expect(row).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Width' })).toBeVisible()
    await user.click(row)
    expect(row).toHaveAttribute('aria-expanded', 'false')
  })

  it('opens a parent when its link is followed', async () => {
    const user = userEvent.setup()
    render(
      <TreeNav
        sections={sections}
        renderLink={(_item, { onClick, ...props }) => (
          <a
            {...props}
            onClick={event => {
              event.preventDefault()
              onClick?.()
            }}
          />
        )}
      />
    )
    await user.click(screen.getByRole('link', { name: 'Color' }))
    expect(
      screen.getByRole('button', { name: 'Hide Color pages' })
    ).toHaveAttribute('aria-expanded', 'true')
    await user.click(screen.getByRole('link', { name: 'Color' }))
    expect(
      screen.getByRole('button', { name: 'Hide Color pages' })
    ).toHaveAttribute('aria-expanded', 'true')
  })

  it('collapses a section from its heading', async () => {
    const user = userEvent.setup()
    render(<TreeNav sections={sections} />)
    await user.click(screen.getByRole('button', { name: 'Components' }))
    expect(screen.getByRole('button', { name: 'Components' })).toHaveAttribute(
      'aria-expanded',
      'false'
    )
    expect(screen.queryByRole('button', { name: 'Form' })).toBeNull()
  })

  it('links a section heading to its landing page', () => {
    render(<TreeNav sections={sections} currentHref="/charts/" />)
    const heading = screen.getByRole('heading', { name: 'Charts' })
    const link = screen.getByRole('link', { name: 'Charts' })
    expect(heading).toContainElement(link)
    expect(link).toHaveAttribute('href', '/charts/')
    expect(link).toHaveAttribute('aria-current', 'page')
  })

  it('folds a linked section from its chevron', async () => {
    const user = userEvent.setup()
    render(<TreeNav sections={sections} />)
    const toggle = screen.getByRole('button', { name: 'Hide Charts pages' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.click(toggle)
    expect(
      screen.getByRole('button', { name: 'Show Charts pages' })
    ).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Bar' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Charts' })).toBeInTheDocument()
  })

  it('leaves a linked section heading inactive on its pages', () => {
    render(<TreeNav sections={sections} currentHref="/charts/bar/" />)
    expect(screen.getByRole('link', { name: 'Charts' })).not.toHaveAttribute(
      'aria-current'
    )
    expect(screen.getByRole('link', { name: 'Bar' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  })

  it('renders disabled pages as text with a hint for screen readers', () => {
    render(<TreeNav sections={sections} disabledHint="soon" />)
    expect(screen.queryByRole('link', { name: /Changelog/ })).toBeNull()
    expect(screen.getByText('Changelog')).toBeInTheDocument()
    expect(screen.getByText('(soon)', { exact: false })).toHaveClass('sr-only')
  })

  it('renders badges next to the label', async () => {
    render(
      <TreeNav sections={sections} currentHref="/components/form/switch/" />
    )
    expect(screen.getByRole('link', { name: 'Switch New' })).toBeInTheDocument()
  })

  it('uses a custom link renderer', () => {
    render(
      <TreeNav
        sections={sections}
        renderLink={(item, props) => <a {...props} data-custom={item.id} />}
      />
    )
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute(
      'data-custom',
      'overview'
    )
  })

  it('supports controlled expanded state', async () => {
    const user = userEvent.setup()
    const onExpandedChange = jest.fn()
    render(
      <TreeNav
        sections={sections}
        expanded={['foundations']}
        onExpandedChange={onExpandedChange}
      />
    )
    expect(screen.queryByRole('button', { name: 'Form' })).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Show Color pages' }))
    expect(onExpandedChange).toHaveBeenCalledWith(['foundations', 'color'])
  })
})

describe('components/TreeNav utils', () => {
  it('normalizes trailing slashes, queries and hashes', () => {
    expect(normalizeHref('/a/b/?x=1#y')).toBe('/a/b')
    expect(normalizeHref('/')).toBe('/')
  })

  it('finds the trail of ids to a page', () => {
    expect(findTrail(sections[1].items, '/foundations/color/palette')).toEqual([
      'color',
      'palette',
    ])
    expect(findTrail(sections[1].items, '/missing/')).toEqual([])
    expect(findTrail(sections[1].items, undefined)).toEqual([])
  })
})
