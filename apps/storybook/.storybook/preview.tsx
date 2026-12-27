import type React from 'react'
import type { Decorator } from '@storybook/nextjs'
import { ThemeProvider } from '@clera/ui/theme'
import { chartLayoutDecorator, NoticeHeading, NoticeTitle } from '@clera/docs'
import { withThemeProvider } from './decorator/withThemeProvider'
import { withPlaygroundPreview } from './decorator/withPlaygroundPreview'
import { DocsContainerArgs, DocWrapper } from './components/DocWrapper'
import { SITE_NOTICES } from './siteNotices'
import '@clera/ui/styles/satoshi.css'
import '@clera/ui/styles/jetbrains-mono.css'
import '@clera/ui/styles/prose.css'
import '@clera/ui/styles/globals.css'
import '@clera/docs/styles/previewMotion.css'
import '@clera/tokens/native/color-light-scope.css'

type PreviewConfig = {
  decorators?: Decorator[]
  parameters?: Record<string, unknown>
}

const preview: PreviewConfig = {
  decorators: [withThemeProvider, chartLayoutDecorator, withPlaygroundPreview],
  parameters: {
    backgrounds: {
      disable: true,
      grid: {
        disable: true,
      },
    },
    layout: 'centered',
    siteNotices: SITE_NOTICES,
    controls: {
      sort: 'alpha',
      expanded: true,
    },
    options: {
      showPanel: true,
      panelPosition: 'bottom',
      bottomPanelHeight: 300,
      storySort: {
        method: 'alphabetical',
        // A nested array orders that group's children: Charts lists its
        // Overview landing page first, then everything else alphabetically.
        order: [
          'Getting Started',
          'Foundations',
          [
            'Accessibility',
            'Border',
            ['*', 'Border Width', 'Dividers'],
            'Color',
            'Elevation',
            ['*', 'Surfaces', 'Shadows', 'Layering'],
            'Radius',
            ['*', 'Radius Scale', 'Nested Radius', 'Shapes'],
            'Sizing',
            ['*', 'Control Sizes', 'Icon Sizes', 'Target Size', 'Density'],
            'Spacing',
            ['*', 'Spacing Scale', 'Component Spacing', 'Layout'],
            'Tokens',
            'Typography',
            ['*', 'Fonts', 'Type Scale', 'Text Styles', 'Code'],
          ],
          'Components',
          'Hooks Index',
          'Layout',
          'Section',
          'Features',
          'Hooks',
          'Charts',
          ['Overview', '*'],
        ],
      },
    },
    docs: {
      components: {
        h1: NoticeTitle,
        h2: NoticeHeading,
      },
      container: ({
        children,
        context,
      }: DocsContainerArgs): React.ReactElement => {
        return (
          <ThemeProvider>
            <DocWrapper context={context}>{children}</DocWrapper>
          </ThemeProvider>
        )
      },
    },
  },
}

export default preview
