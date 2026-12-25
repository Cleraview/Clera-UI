import type { DocNavSection } from '~/content/nav'
import { docTrail } from '../docTrail'

const sections: DocNavSection[] = [
  {
    id: 'start',
    items: [
      { id: 'start', label: 'Getting Started', href: '/getting-started/' },
    ],
  },
  {
    id: 'foundations',
    label: 'Foundations',
    href: '/foundations/',
    items: [
      {
        id: 'border',
        label: 'Border',
        href: '/foundations/border/',
        children: [
          {
            id: 'width',
            label: 'Border Width',
            href: '/foundations/border/border-width/',
          },
        ],
      },
    ],
  },
]

describe('docTrail', () => {
  it('starts with the section label', () => {
    expect(docTrail(sections, '/foundations/border/')).toEqual([
      { label: 'Foundations', href: '/foundations/' },
      { label: 'Border', href: '/foundations/border/' },
    ])
  })

  it('includes every parent page', () => {
    expect(docTrail(sections, '/foundations/border/border-width/')).toEqual([
      { label: 'Foundations', href: '/foundations/' },
      { label: 'Border', href: '/foundations/border/' },
      { label: 'Border Width', href: '/foundations/border/border-width/' },
    ])
  })

  it('returns only the section on its landing page', () => {
    expect(docTrail(sections, '/foundations/')).toEqual([
      { label: 'Foundations', href: '/foundations/' },
    ])
  })

  it('skips sections without a label', () => {
    expect(docTrail(sections, '/getting-started/')).toEqual([
      { label: 'Getting Started', href: '/getting-started/' },
    ])
  })

  it('returns nothing for unknown pages', () => {
    expect(docTrail(sections, '/missing/')).toEqual([])
  })
})
