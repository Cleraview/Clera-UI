import { listComponents, listHooks } from '../storyIndex'
import type { StoryIndex } from '../storyIndex'

const index: StoryIndex = {
  entries: {
    'overview--docs': { id: 'overview--docs', title: 'Overview', type: 'docs' },
    'charts-bar--docs': {
      id: 'charts-bar--docs',
      title: 'Charts/Bar',
      type: 'docs',
    },
    'components-button--primary': {
      id: 'components-button--primary',
      title: 'Components/Button',
      type: 'story',
    },
    'components-button--docs': {
      id: 'components-button--docs',
      title: 'Components/Button',
      type: 'docs',
    },
    'components-form-combobox--docs': {
      id: 'components-form-combobox--docs',
      title: 'Components/Form/ComboBox',
      type: 'docs',
    },
    'components-alert-dialog--basic': {
      id: 'components-alert-dialog--basic',
      title: 'Components/Alert Dialog',
      type: 'story',
    },
  },
}

describe('listComponents', () => {
  it('lists only UI components, one per title, sorted by name', () => {
    expect(listComponents(index).map(c => c.name)).toEqual([
      'Alert Dialog',
      'Button',
      'Combo Box',
    ])
  })

  it('links to the docs page when a component has one', () => {
    const button = listComponents(index).find(c => c.name === 'Button')
    expect(button?.href).toBe('./?path=/docs/components-button--docs')
  })

  it('falls back to the first story when there is no docs page', () => {
    const dialog = listComponents(index).find(c => c.name === 'Alert Dialog')
    expect(dialog?.href).toBe('./?path=/story/components-alert-dialog--basic')
  })

  it('returns an empty list for an empty index', () => {
    expect(listComponents({ entries: {} })).toEqual([])
  })
})

describe('listHooks', () => {
  const hooks: StoryIndex = {
    entries: {
      'hooks-overview--docs': {
        id: 'hooks-overview--docs',
        title: 'Hooks/Overview',
        type: 'docs',
      },
      'hooks-usemediaquery--default': {
        id: 'hooks-usemediaquery--default',
        title: 'Hooks/useMediaQuery',
        type: 'story',
      },
      'hooks-usemediaquery--docs': {
        id: 'hooks-usemediaquery--docs',
        title: 'Hooks/useMediaQuery',
        type: 'docs',
      },
      'hooks-useelementsize--docs': {
        id: 'hooks-useelementsize--docs',
        title: 'Hooks/useElementSize',
        type: 'docs',
      },
      'components-button--docs': {
        id: 'components-button--docs',
        title: 'Components/Button',
        type: 'docs',
      },
    },
  }

  it('lists hooks by their code name and skips the overview page', () => {
    expect(listHooks(hooks).map(h => h.name)).toEqual([
      'useElementSize',
      'useMediaQuery',
    ])
  })

  it('links to the docs page of each hook', () => {
    const hook = listHooks(hooks).find(h => h.name === 'useMediaQuery')
    expect(hook?.href).toBe('./?path=/docs/hooks-usemediaquery--docs')
  })
})
