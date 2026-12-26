import React from 'react'
import { TableOfContents } from '@/blocks/TableOfContents'
import { collectHeadingIds, resolveTab, writeHash } from '@/utils/tabs/docTabs'

const tabs = [
  { id: 'examples', headingIds: ['default', 'sent'] },
  { id: 'code', headingIds: ['api', 'bubblegroup'] },
]

describe('collectHeadingIds', () => {
  it('reads nested ids from every table of contents in the tree', () => {
    const tree = React.createElement(
      'section',
      null,
      React.createElement('div', null, 'body'),
      React.createElement(
        'div',
        null,
        React.createElement(TableOfContents, {
          items: [
            {
              id: 'api',
              label: 'API',
              children: [{ id: 'bubblegroup', label: 'BubbleGroup' }],
            },
            { id: 'accessibility', label: 'Accessibility' },
          ],
        })
      )
    )
    expect(collectHeadingIds(tree)).toEqual([
      'api',
      'bubblegroup',
      'accessibility',
    ])
  })

  it('ignores text and elements without items', () => {
    expect(
      collectHeadingIds(['text', React.createElement('p', null, 'x')])
    ).toEqual([])
  })
})

describe('resolveTab', () => {
  it('matches a tab id first', () => {
    expect(resolveTab('#code', tabs)).toEqual({ tab: 'code' })
  })

  it('finds the tab that owns a heading', () => {
    expect(resolveTab('#bubblegroup', tabs)).toEqual({
      tab: 'code',
      heading: 'bubblegroup',
    })
  })

  it('returns null for an empty or unknown hash', () => {
    expect(resolveTab('', tabs)).toBeNull()
    expect(resolveTab('#missing', tabs)).toBeNull()
  })
})

describe('writeHash', () => {
  it('replaces the hash without adding a history entry', () => {
    const before = window.history.length
    writeHash('usage')
    expect(window.location.hash).toBe('#usage')
    expect(window.history.length).toBe(before)
  })
})
