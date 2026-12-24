import { fireEvent, render, screen, within } from '@testing-library/react'
import type React from 'react'
import {
  NavigationMenu,
  NavigationMenuCard,
  NavigationMenuContent,
  NavigationMenuDrawer,
  NavigationMenuGrid,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuToggle,
  NavigationMenuTrigger,
  type NavigationMenuItemDef,
  type NavigationMenuLinkProps,
} from '@/components/navigation/menu'
import {
  items,
  megaItems,
  soonItems,
} from '@/components/navigation/menu/__stories__/navigationMenuItems'
import { stubResizeObserver } from '@/test-utils/resizeObserver'

stubResizeObserver()

const RouterLink: React.FC<NavigationMenuLinkProps> = props => (
  <a data-router="" {...props} />
)

const openSection = (name: string) => {
  const trigger = screen.getByRole('button', { name: new RegExp(name) })
  fireEvent.click(trigger)
  return trigger
}

describe('NavigationMenu with items', () => {
  it('renders plain links and triggers from data', () => {
    render(<NavigationMenu aria-label="Main" items={items} />)
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Foundations' })).toHaveAttribute(
      'href',
      '/foundations/'
    )
    expect(screen.getByRole('button', { name: /Components/ })).toHaveAttribute(
      'aria-expanded',
      'false'
    )
  })

  it('opens a section with cards, previews and a footer', () => {
    render(<NavigationMenu aria-label="Main" items={items} />)
    const trigger = openSection('Components')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: /Button/ })).toHaveAttribute(
      'href',
      '/components/button/'
    )
    expect(screen.getByTestId('button-preview').parentElement).toHaveAttribute(
      'aria-hidden'
    )
    expect(
      screen.getByRole('link', { name: 'Browse all components' })
    ).toHaveAttribute('href', '/components/')
  })

  it('renders custom section content', () => {
    render(<NavigationMenu aria-label="Main" items={items} />)
    openSection('Showcases')
    expect(screen.getByText('Custom showcase panel')).toBeInTheDocument()
  })

  it('uses the router link component', () => {
    render(
      <NavigationMenu aria-label="Main" items={items} linkAs={RouterLink} />
    )
    expect(screen.getByRole('link', { name: 'Foundations' })).toHaveAttribute(
      'data-router'
    )
  })

  it('marks the active link and section from activeHref', () => {
    render(
      <NavigationMenu
        aria-label="Main"
        items={items}
        activeHref="/components/button/"
      />
    )
    const trigger = screen.getByRole('button', { name: /Components/ })
    expect(trigger).toHaveAttribute('data-active')
    fireEvent.click(trigger)
    expect(screen.getByRole('link', { name: /Button/ })).toHaveAttribute(
      'aria-current',
      'page'
    )
  })

  it('lets isActive decide the active section', () => {
    render(
      <NavigationMenu
        aria-label="Main"
        items={items}
        isActive={item => item.label === 'Foundations'}
      />
    )
    expect(screen.getByRole('link', { name: 'Foundations' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  })

  it('renders cards with a custom renderItem per section', () => {
    render(
      <NavigationMenu
        aria-label="Main"
        items={[
          {
            ...items[1],
            renderItem: card => (
              <li key={card.href}>
                <a href={card.href}>Custom {card.title}</a>
              </li>
            ),
          },
        ]}
      />
    )
    openSection('Components')
    expect(
      screen.getByRole('link', { name: 'Custom Button' })
    ).toBeInTheDocument()
  })

  it('applies classNames per section and globally', () => {
    render(
      <NavigationMenu
        aria-label="Main"
        items={[{ ...items[1], classNames: { trigger: 'own-trigger' } }]}
        classNames={{ list: 'own-list' }}
      />
    )
    expect(screen.getByRole('button', { name: /Components/ })).toHaveClass(
      'own-trigger'
    )
    expect(screen.getByRole('list')).toHaveClass('own-list')
  })

  it('styles the panel with the variant', () => {
    const { container, rerender } = render(
      <NavigationMenu aria-label="Main" items={items} />
    )
    const viewport = () =>
      container.querySelector('[class*="--radix-navigation-menu-viewport"]')
    openSection('Components')
    expect(viewport()).toHaveClass('border')
    rerender(
      <NavigationMenu aria-label="Main" items={items} variant="elevated" />
    )
    expect(viewport()).not.toHaveClass('border')
    expect(viewport()).toHaveClass('bg-ds-elevation-surface-raised')
  })

  it('keeps the card title and description together', () => {
    render(<NavigationMenu aria-label="Main" items={items} />)
    openSection('Components')
    const title = screen.getByText('Button')
    const description = screen.getByText('Trigger an action.')
    expect(title.parentElement?.parentElement).toBe(description.parentElement)
  })

  it('closes the open section with Escape', () => {
    render(<NavigationMenu aria-label="Main" items={items} />)
    const trigger = openSection('Components')
    fireEvent.keyDown(screen.getByRole('link', { name: /Button/ }), {
      key: 'Escape',
    })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('NavigationMenu compound parts', () => {
  it('composes the same menu by hand', () => {
    render(
      <NavigationMenu aria-label="Docs">
        <NavigationMenuItem>
          <NavigationMenuLink href="/guides/">Guides</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Charts</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuGrid columns={1}>
              <NavigationMenuCard href="/charts/bar/" title="Bar" />
            </NavigationMenuGrid>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenu>
    )
    expect(screen.getByRole('link', { name: 'Guides' })).toBeInTheDocument()
    openSection('Charts')
    expect(screen.getByRole('link', { name: 'Bar' })).toHaveAttribute(
      'href',
      '/charts/bar/'
    )
  })
})

describe('NavigationMenuDrawer', () => {
  it('lists sections and their links without previews', () => {
    const onClose = jest.fn()
    render(
      <NavigationMenuDrawer
        open
        onClose={onClose}
        items={items}
        activeHref="/components/switch/"
        duration={0}
      />
    )
    const nav = screen.getByRole('navigation', { name: 'Mobile' })
    expect(
      within(nav).getByRole('link', { name: 'Foundations' })
    ).toBeInTheDocument()
    expect(
      within(nav).getByRole('list', { name: 'Components' })
    ).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Switch' })).toHaveAttribute(
      'aria-current',
      'page'
    )
    expect(
      within(nav).getByRole('link', { name: 'All showcases' })
    ).toBeInTheDocument()
    expect(screen.queryByTestId('button-preview')).not.toBeInTheDocument()
  })

  it('closes and reports the link after navigating', () => {
    const onClose = jest.fn()
    const onNavigate = jest.fn()
    render(
      <NavigationMenuDrawer
        open
        onClose={onClose}
        onNavigate={onNavigate}
        items={items}
        duration={0}
      />
    )
    fireEvent.click(screen.getByRole('link', { name: 'Button' }))
    expect(onNavigate).toHaveBeenCalledWith('/components/button/')
    expect(onClose).toHaveBeenCalled()
  })
})

describe('NavigationMenuDrawer top depth', () => {
  it('lists only the top level sections as links', () => {
    render(
      <NavigationMenuDrawer
        open
        onClose={jest.fn()}
        items={megaItems}
        depth="top"
        duration={0}
      />
    )
    const nav = screen.getByRole('navigation', { name: 'Mobile' })
    expect(within(nav).queryByRole('list', { name: 'Form' })).toBeNull()
    expect(within(nav).queryByRole('link', { name: 'Dialog' })).toBeNull()
    expect(
      within(nav).getByRole('link', { name: 'Components' })
    ).toHaveAttribute('href', '/components/')
  })

  it('renders the footer after the links', () => {
    render(
      <NavigationMenuDrawer
        open
        onClose={jest.fn()}
        items={items}
        depth="top"
        id="mobile-menu"
        duration={0}
        footer={<a href="/start/">Get started</a>}
      />
    )
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toHaveAttribute(
      'id',
      'mobile-menu'
    )
    expect(screen.getByRole('link', { name: 'Get started' })).toHaveAttribute(
      'href',
      '/start/'
    )
  })

  it('names the dialog with aria-label and skips the title row', () => {
    render(
      <NavigationMenuDrawer
        open
        onClose={jest.fn()}
        items={items}
        depth="top"
        aria-label="Site menu"
        showCloseButton={false}
        duration={0}
      />
    )
    expect(
      screen.getByRole('dialog', { name: 'Site menu' })
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Menu' })).toBeNull()
  })
})

describe('NavigationMenuToggle', () => {
  it('reports the expanded state and keeps its name', () => {
    const { rerender } = render(<NavigationMenuToggle open={false} />)
    const toggle = screen.getByRole('button', { name: 'Menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('data-state', 'closed')
    rerender(<NavigationMenuToggle open />)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveAttribute('data-state', 'open')
  })

  it('accepts a custom label and click handler', () => {
    const onClick = jest.fn()
    render(
      <NavigationMenuToggle open={false} label="Site menu" onClick={onClick} />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Site menu' }))
    expect(onClick).toHaveBeenCalled()
  })
})

describe('NavigationMenu mega layout', () => {
  it('marks the root with the layout', () => {
    render(<NavigationMenu aria-label="Main" items={megaItems} layout="mega" />)
    expect(screen.getByRole('navigation', { name: 'Main' })).toHaveAttribute(
      'data-layout',
      'mega'
    )
  })

  it('opens mega panels across the full width by default', () => {
    render(<NavigationMenu aria-label="Main" items={megaItems} layout="mega" />)
    expect(screen.getByRole('navigation', { name: 'Main' })).toHaveClass(
      'static'
    )
  })

  it('keeps a mega panel the size of its content when fullWidth is off', () => {
    render(
      <NavigationMenu
        aria-label="Main"
        items={megaItems}
        layout="mega"
        fullWidth={false}
      />
    )
    expect(screen.getByRole('navigation', { name: 'Main' })).toHaveClass(
      'relative'
    )
    openSection('Components')
    const featured = screen.getByRole('region', { name: 'Featured' })
    const cards = within(featured).getAllByRole('list')[0]
    expect(cards).toHaveClass('w-full')
    expect(cards).not.toHaveClass('w-[46rem]')
  })

  it('lists grouped links under headings with View all last', () => {
    render(<NavigationMenu aria-label="Main" items={megaItems} layout="mega" />)
    openSection('Components')
    const groups = screen.getByRole('region', { name: 'All components' })
    const form = within(groups).getByRole('list', { name: 'Form' })
    expect(
      within(form)
        .getAllByRole('link')
        .map(link => link.textContent)
    ).toEqual(['Input', 'Select'])
    const links = within(groups).getAllByRole('link')
    expect(links[links.length - 1]).toHaveTextContent('View all components')
    expect(screen.getByRole('region', { name: 'Featured' })).toContainElement(
      screen.getByTestId('mega-preview')
    )
  })

  it('marks a section active when one of its group links matches', () => {
    render(
      <NavigationMenu
        aria-label="Main"
        items={megaItems}
        layout="mega"
        activeHref="/components/select/"
      />
    )
    const trigger = screen.getByRole('button', { name: /Components/ })
    expect(trigger).toHaveAttribute('data-active')
    fireEvent.click(trigger)
    expect(screen.getByRole('link', { name: 'Select' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  })

  it('wraps panels in the container and shows a section header', () => {
    render(
      <NavigationMenu
        aria-label="Main"
        items={megaItems}
        layout="mega"
        classNames={{ container: 'own-container' }}
      />
    )
    openSection('Showcases')
    const title = screen.getByText('Showcases', { selector: 'p' })
    expect(title.closest('.own-container')).toBeInTheDocument()
    expect(screen.getByText('Full pages built with Clera.')).toBeInTheDocument()
  })

  it('lists groups in the drawer without previews', () => {
    render(
      <NavigationMenuDrawer
        open
        onClose={jest.fn()}
        items={megaItems}
        duration={0}
      />
    )
    expect(screen.getByRole('list', { name: 'Form' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Dialog' })).toBeInTheDocument()
    expect(screen.queryByTestId('mega-preview')).not.toBeInTheDocument()
  })
})

describe('NavigationMenu entries without a page', () => {
  it('shows them as text with their badge instead of links', () => {
    render(<NavigationMenu aria-label="Main" items={soonItems} layout="mega" />)
    openSection('Clera AI')
    expect(screen.getByRole('link', { name: 'Chat' })).toBeInTheDocument()
    for (const name of [
      'Suggestions',
      'Streaming response',
      'View all AI components',
    ]) {
      expect(
        screen.queryByRole('link', { name: new RegExp(name) })
      ).not.toBeInTheDocument()
      expect(
        screen.getByText(name).closest('li') ?? screen.getByText(name)
      ).toHaveTextContent('Coming soon')
    }
  })

  it('wraps text badges in a pill and leaves badge elements as they are', () => {
    const badgeItems: NavigationMenuItemDef[] = [
      {
        ...soonItems[0],
        groups: [
          {
            title: 'Conversation',
            items: [
              { title: 'Suggestions', badge: 'Soon' },
              {
                title: 'Reasoning',
                badge: <span data-testid="custom-badge">Later</span>,
              },
            ],
          },
        ],
      },
    ]
    render(
      <NavigationMenu aria-label="Main" items={badgeItems} layout="mega" />
    )
    openSection('Clera AI')
    expect(screen.getByText('Soon')).toHaveClass('bg-ds-primary-bold')
    const custom = screen.getByTestId('custom-badge')
    expect(custom.parentElement).not.toHaveClass('bg-ds-primary-bold')
    expect(custom.parentElement).not.toHaveClass('text-ds-inverse')
  })

  it('never marks them active', () => {
    render(<NavigationMenu aria-label="Main" items={soonItems} layout="mega" />)
    openSection('Clera AI')
    const suggestions = screen.getByText('Suggestions')
    expect(suggestions.closest('[data-active]')).toBeNull()
    expect(
      screen.getByRole('button', { name: /Clera AI/ })
    ).not.toHaveAttribute('data-active')
  })

  it('lists them as text in the drawer', () => {
    render(
      <NavigationMenuDrawer
        open
        onClose={jest.fn()}
        items={soonItems}
        duration={0}
      />
    )
    expect(screen.getByRole('link', { name: 'Chat' })).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: /Suggestions/ })
    ).not.toBeInTheDocument()
    expect(screen.getByText('Suggestions').parentElement).toHaveTextContent(
      'Coming soon'
    )
  })
})
