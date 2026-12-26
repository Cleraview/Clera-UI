import { render } from '@testing-library/react'
import { FiGrid, FiList } from 'react-icons/fi'
import { Tabs } from '@/components/tabs'
import type { TabsVariant } from '@/components/tabs'
import { axe } from '@test-utils/axe'

const variants: TabsVariant[] = ['underline', 'segmented']

describe('components/tabs accessibility', () => {
  it.each(variants)('has no violations with panels, %s', async variant => {
    const { container } = render(
      <Tabs defaultValue="usage" variant={variant}>
        <Tabs.List aria-label="Page sections">
          <Tabs.Tab value="usage">Usage</Tabs.Tab>
          <Tabs.Tab value="code">Code</Tabs.Tab>
          <Tabs.Tab value="changelog" disabled>
            Changelog
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="usage">Usage content</Tabs.Panel>
        <Tabs.Panel value="code">Code content</Tabs.Panel>
        <Tabs.Panel value="changelog">Changelog content</Tabs.Panel>
      </Tabs>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it.each(variants)('has no violations as a list only, %s', async variant => {
    const { container } = render(
      <Tabs.List aria-label="Color theme" variant={variant} defaultValue="dark">
        <Tabs.Tab value="light">Light</Tabs.Tab>
        <Tabs.Tab value="dark">Dark</Tabs.Tab>
        <Tabs.Tab value="system" disabled>
          System
        </Tabs.Tab>
      </Tabs.List>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with icon only tabs named by aria-label', async () => {
    const { container } = render(
      <Tabs.List aria-label="Layout" variant="segmented" defaultValue="grid">
        <Tabs.Tab value="grid" icon={<FiGrid />} aria-label="Grid" />
        <Tabs.Tab value="list" icon={<FiList />} aria-label="List" />
      </Tabs.List>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
