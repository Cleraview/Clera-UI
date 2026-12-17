import type React from 'react'
import type { Decorator } from '@storybook/nextjs'
import { ThemeProvider } from '@clera/ui/theme'
import { chartLayoutDecorator } from '@clera/docs'
import { withThemeProvider } from './decorator/withThemeProvider'
import { DocsContainerArgs, DocWrapper } from './components/DocWrapper'
import '@clera/ui/styles/satoshi.css'
import '@clera/ui/styles/jetbrains-mono.css'
import '@clera/ui/styles/prose.css'
import '@clera/ui/styles/globals.css'
import './theme-light-scope.css'

type PreviewConfig = {
  decorators?: Decorator[]
  parameters?: Record<string, unknown>
}

const preview: PreviewConfig = {
  decorators: [withThemeProvider, chartLayoutDecorator],
  parameters: {
    backgrounds: {
      disable: true,
      grid: {
        disable: true,
      },
    },
    layout: 'centered',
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
          'Overview',
          'Components',
          'Hooks Index',
          'Foundations',
          'Layout',
          'Section',
          'Features',
          'Components',
          'Hooks',
          'Charts',
          ['Overview', '*'],
        ],
      },
    },
    docs: {
      container: ({ children, context }: DocsContainerArgs): React.ReactElement => {
        return (
          <ThemeProvider>
            <DocWrapper context={context}>
              {children}
            </DocWrapper>
          </ThemeProvider>
        )
      },
    },
  },
}

export default preview