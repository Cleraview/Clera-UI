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
    'ui-button--primary': {
      id: 'ui-button--primary',
      title: 'UI/Button',
      type: 'story',
    },
    'ui-button--docs': {
      id: 'ui-button--docs',
      title: 'UI/Button',
      type: 'docs',
    },
    'ui-form-combobox--docs': {
      id: 'ui-form-combobox--docs',
      title: 'UI/Form/ComboBox',
      type: 'docs',
    },
    'ui-alert-dialog--basic': {
      id: 'ui-alert-dialog--basic',
      title: 'UI/Alert Dialog',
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
    expect(button?.href).toBe('./?path=/docs/ui-button--docs')
  })

  it('falls back to the first story when there is no docs page', () => {
    const dialog = listComponents(index).find(c => c.name === 'Alert Dialog')
    expect(dialog?.href).toBe('./?path=/story/ui-alert-dialog--basic')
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
      'ui-button--docs': {
        id: 'ui-button--docs',
        title: 'UI/Button',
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
