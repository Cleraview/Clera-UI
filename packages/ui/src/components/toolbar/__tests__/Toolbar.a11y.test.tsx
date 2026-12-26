import { render } from '@testing-library/react'
import { FiAlignCenter, FiAlignLeft, FiMinus, FiPlus } from 'react-icons/fi'
import { Toolbar } from '@/components/toolbar'
import type { ToolbarPlacement, ToolbarVariant } from '@/components/toolbar'
import { axe } from '@test-utils/axe'

const variants: ToolbarVariant[] = ['floating', 'outline', 'plain']
const placements: ToolbarPlacement[] = ['inline', 'bottom-center', 'left']

const FullToolbar = ({
  variant,
  placement,
}: {
  variant?: ToolbarVariant
  placement?: ToolbarPlacement
}) => (
  <div className="relative">
    <Toolbar aria-label="Editor" variant={variant} placement={placement}>
      <Toolbar.Button icon={<FiMinus />} label="Zoom out" shortcut="-" />
      <Toolbar.Button icon={<FiPlus />} label="Zoom in" shortcut="=" />
      <Toolbar.Separator />
      <Toolbar.ToggleGroup type="single" aria-label="Align" defaultValue="left">
        <Toolbar.ToggleItem value="left" icon={<FiAlignLeft />} label="Left" />
        <Toolbar.ToggleItem
          value="center"
          icon={<FiAlignCenter />}
          label="Center"
        />
      </Toolbar.ToggleGroup>
      <Toolbar.Separator />
      <Toolbar.Toggle label="Rulers" defaultPressed>
        Rulers
      </Toolbar.Toggle>
      <Toolbar.Button disabled>Reset</Toolbar.Button>
      <Toolbar.Menu
        label="Zoom"
        items={[{ value: 'fit', label: 'Zoom to fit' }]}
      >
        100%
      </Toolbar.Menu>
      <Toolbar.Menu
        label="More tools"
        items={[{ value: 'pen', label: 'Pen' }]}
      />
      <Toolbar.Link href="/docs">Docs</Toolbar.Link>
    </Toolbar>
  </div>
)

describe('components/toolbar accessibility', () => {
  it.each(variants)('has no violations with the %s variant', async variant => {
    const { container } = render(<FullToolbar variant={variant} />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it.each(placements)('has no violations when placed %s', async placement => {
    const { container } = render(<FullToolbar placement={placement} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
