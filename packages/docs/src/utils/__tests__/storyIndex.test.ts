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
    'component-button--primary': {
      id: 'component-button--primary',
      title: 'Component/Button',
      type: 'story',
    },
    'component-button--docs': {
      id: 'component-button--docs',
      title: 'Component/Button',
      type: 'docs',
    },
    'component-form-combobox--docs': {
      id: 'component-form-combobox--docs',
      title: 'Component/Form/ComboBox',
      type: 'docs',
    },
    'component-alert-dialog--basic': {
      id: 'component-alert-dialog--basic',
      title: 'Component/Alert Dialog',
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
    expect(button?.href).toBe('./?path=/docs/component-button--docs')
  })

  it('falls back to the first story when there is no docs page', () => {
    const dialog = listComponents(index).find(c => c.name === 'Alert Dialog')
    expect(dialog?.href).toBe('./?path=/story/component-alert-dialog--basic')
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
      'component-button--docs': {
        id: 'component-button--docs',
        title: 'Component/Button',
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
