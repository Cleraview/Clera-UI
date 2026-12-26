import type { ChangeEntry, Changelog } from '@/utils/changelog/changelogData'
import { componentChanges } from '../componentChanges'
import { componentOptions, ALL_COMPONENTS } from '../componentOptions'
import { contributorLabel } from '../contributorLabel'
import { lastChange } from '../lastChange'
import { withSearchParam } from '../withSearchParam'
import { docIdOf } from '@/utils/stories/docId'

const entry = (id: string, components: string[]): ChangeEntry => ({
  id,
  type: 'fix',
  packages: ['@clera/ui'],
  components,
  contributors: [],
  summary: [],
})

const changelog: Changelog = {
  components: {
    'components-button--docs': {
      id: 'components-button--docs',
      title: 'Components/Button',
      label: 'Button',
    },
    'charts-bar--docs': {
      id: 'charts-bar--docs',
      title: 'Charts/Bar',
      label: 'Bar',
    },
    'components-card--docs': {
      id: 'components-card--docs',
      title: 'Components/Card',
      label: 'Card',
    },
  },
  upcoming: [entry('u1', ['components-button--docs'])],
  releases: [
    {
      id: '@clera/ui@0.2.0',
      package: '@clera/ui',
      version: '0.2.0',
      date: '2027-01-12',
      entries: [
        entry('r1', ['components-button--docs']),
        entry('r2', ['charts-bar--docs']),
      ],
    },
    {
      id: '@clera/ui@0.1.0',
      package: '@clera/ui',
      version: '0.1.0',
      entries: [entry('r3', ['charts-bar--docs'])],
    },
  ],
}

describe('componentChanges', () => {
  it('keeps only entries and releases that touch the component', () => {
    const changes = componentChanges(changelog, 'charts-bar--docs')
    expect(changes.upcoming).toEqual([])
    expect(changes.releases.map(release => release.id)).toEqual([
      '@clera/ui@0.2.0',
      '@clera/ui@0.1.0',
    ])
    expect(changes.releases[0].entries.map(item => item.id)).toEqual(['r2'])
  })
})

describe('lastChange', () => {
  it('prefers unreleased changes, then the latest release', () => {
    expect(
      lastChange(componentChanges(changelog, 'components-button--docs'))
    ).toEqual({
      kind: 'upcoming',
      count: 1,
    })
    expect(
      lastChange(componentChanges(changelog, 'charts-bar--docs'))
    ).toMatchObject({
      kind: 'release',
      release: { version: '0.2.0' },
    })
    expect(
      lastChange(componentChanges(changelog, 'components-card--docs'))
    ).toBeNull()
  })
})

describe('componentOptions', () => {
  it('lists components that have changes, grouped by section', () => {
    expect(componentOptions(changelog)).toEqual([
      { value: ALL_COMPONENTS, label: 'All components' },
      { value: 'charts-bar--docs', label: 'Bar', group: 'Charts' },
      {
        value: 'components-button--docs',
        label: 'Button',
        group: 'Components',
      },
    ])
  })
})

describe('contributorLabel', () => {
  it('shows a handle with @ and falls back to the name', () => {
    expect(contributorLabel({ handle: 'octocat' })).toBe('@octocat')
    expect(contributorLabel({ name: 'Ada Lovelace' })).toBe('Ada Lovelace')
  })
})

describe('withSearchParam', () => {
  it('appends to a path with or without a query', () => {
    expect(withSearchParam('/changelog/', 'component', 'a b')).toBe(
      '/changelog/?component=a%20b'
    )
    expect(withSearchParam('./?path=/docs/x', 'component', 'y')).toBe(
      './?path=/docs/x&component=y'
    )
    expect(withSearchParam('/c/#top', 'component', 'y')).toBe(
      '/c/?component=y#top'
    )
  })
})

describe('docIdOf', () => {
  it('matches Storybook doc ids', () => {
    expect(docIdOf('Components/Form/Combo Box')).toBe(
      'components-form-combo-box--docs'
    )
    expect(docIdOf('Hooks/Clipboard/useCopyToClipboard')).toBe(
      'hooks-clipboard-usecopytoclipboard--docs'
    )
  })
})
