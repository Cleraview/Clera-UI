import type { Meta, StoryObj } from '@storybook/nextjs'
import {
  ColorAccentsScene,
  ColorAloneDoScene,
  ColorAloneDontScene,
  ColorRolesScene,
  ColorStatusScene,
  ColorSurfacesScene,
  OneBoldDoScene,
  OneBoldDontScene,
  StatusMeaningDoScene,
  StatusMeaningDontScene,
  TonePairDoScene,
  TonePairDontScene,
} from '../color'

const meta: Meta = {
  title: 'Scenes/Color',
  tags: ['!dev', '!autodocs', '!test'],
  parameters: {
    layout: 'fullscreen',
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj

export const Roles: Story = { render: () => <ColorRolesScene /> }

export const Surfaces: Story = { render: () => <ColorSurfacesScene /> }

export const Status: Story = { render: () => <ColorStatusScene /> }

export const Accents: Story = { render: () => <ColorAccentsScene /> }

export const ColorAloneDo: Story = { render: () => <ColorAloneDoScene /> }

export const ColorAloneDont: Story = { render: () => <ColorAloneDontScene /> }

export const StatusMeaningDo: Story = { render: () => <StatusMeaningDoScene /> }

export const StatusMeaningDont: Story = {
  render: () => <StatusMeaningDontScene />,
}

export const OneBoldDo: Story = { render: () => <OneBoldDoScene /> }

export const OneBoldDont: Story = { render: () => <OneBoldDontScene /> }

export const TonePairDo: Story = { render: () => <TonePairDoScene /> }

export const TonePairDont: Story = { render: () => <TonePairDontScene /> }
