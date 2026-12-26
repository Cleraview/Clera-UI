import {
  classifyHref,
  noticesForSlot,
  parseInline,
  resolveNotices,
  slotKey,
} from '@/utils/notices/notices'
import { statusFromTags } from '@/utils/notices/status'
import { readDocNotices } from '@/utils/notices/docNotices'

describe('slotKey', () => {
  it('maps every placement to a slot', () => {
    expect(slotKey()).toBe('subtitle')
    expect(slotKey('page')).toBe('page')
    expect(slotKey({ tab: 'usage' })).toBe('tab:usage')
    expect(slotKey({ section: 'basic' })).toBe('section:basic')
  })
})

describe('classifyHref', () => {
  it('detects story links, anchors, external and relative urls', () => {
    expect(classifyHref('?path=/docs/components-alert--docs')).toEqual({
      kind: 'story',
      id: 'components-alert--docs',
    })
    expect(
      classifyHref('/?path=/story/components-alert--solid&args=a')
    ).toEqual({
      kind: 'story',
      id: 'components-alert--solid',
    })
    expect(classifyHref('#async-options')).toEqual({
      kind: 'anchor',
      id: 'async-options',
    })
    expect(classifyHref('https://example.com')).toEqual({
      kind: 'external',
      href: 'https://example.com',
    })
    expect(classifyHref('/assets/logo.png')).toEqual({
      kind: 'relative',
      href: '/assets/logo.png',
    })
  })
})

describe('parseInline', () => {
  it('splits text, code and links', () => {
    expect(parseInline('Use `Sheet` or [Drawer](#drawer) now')).toEqual([
      { kind: 'text', value: 'Use ' },
      { kind: 'code', value: 'Sheet' },
      { kind: 'text', value: ' or ' },
      {
        kind: 'link',
        label: 'Drawer',
        target: { kind: 'anchor', id: 'drawer' },
      },
      { kind: 'text', value: ' now' },
    ])
  })

  it('returns plain text untouched', () => {
    expect(parseInline('Plain')).toEqual([{ kind: 'text', value: 'Plain' }])
  })
})

describe('statusFromTags', () => {
  it('reads the first known status tag', () => {
    expect(statusFromTags(['dev', 'status:beta', 'status:new'])).toBe('beta')
    expect(statusFromTags(['status:unknown'])).toBeUndefined()
    expect(statusFromTags(undefined)).toBeUndefined()
  })
})

describe('resolveNotices', () => {
  it('turns a string into an info notice after the subtitle', () => {
    const [notice] = resolveNotices(['Heads up'])
    expect(notice).toMatchObject({
      type: 'info',
      slot: 'subtitle',
      layout: 'inline',
      tone: 'info',
      icon: 'info',
      title: 'Note',
      message: 'Heads up',
      closable: false,
    })
  })

  it('adds the status notice and places deprecated as a page banner', () => {
    const [beta] = resolveNotices([], { status: 'beta' })
    expect(beta).toMatchObject({
      type: 'beta',
      slot: 'subtitle',
      tone: 'warning',
    })
    expect(beta.message).toMatch(/beta/)

    const [deprecated] = resolveNotices([], { status: 'deprecated' })
    expect(deprecated).toMatchObject({ slot: 'page', layout: 'banner' })
  })

  it('drops the default status notice when a notice owns that status', () => {
    const notices = resolveNotices(
      [{ type: 'beta', message: 'Custom beta copy' }],
      { status: 'beta' }
    )
    expect(notices).toHaveLength(1)
    expect(notices[0].message).toBe('Custom beta copy')
  })

  it('resolves actions with default variants and targets', () => {
    const [notice] = resolveNotices([
      {
        message: 'Moved',
        actions: [
          { label: 'Open', to: 'components-sheet--docs' },
          { label: 'Guide', href: 'https://example.com' },
          { label: 'Ignored', href: '#extra' },
        ],
      },
    ])
    expect(notice.actions).toEqual([
      {
        label: 'Open',
        variant: 'primary',
        target: { kind: 'story', id: 'components-sheet--docs' },
      },
      {
        label: 'Guide',
        variant: 'link',
        target: { kind: 'external', href: 'https://example.com' },
      },
    ])
    expect(notice.actionPlacement).toBe('bottom')
  })

  it('shows header notices as solid banners without a preset title', () => {
    const [notice] = resolveNotices([{ placement: 'header', message: 'Hi' }])
    expect(notice).toMatchObject({
      slot: 'header',
      layout: 'banner',
      variant: 'solid',
      title: undefined,
    })
  })

  it('lets a notice pick solid or outline on its own', () => {
    const [inline, banner] = resolveNotices([
      { message: 'A', variant: 'solid' },
      { message: 'B', placement: 'page', variant: 'outline' },
    ])
    expect(inline.variant).toBe('solid')
    expect(banner.variant).toBe('outline')
  })

  it('uses the title line for compact notices', () => {
    const [notice] = resolveNotices([
      { layout: 'compact', message: 'One line' },
    ])
    expect(notice).toMatchObject({ title: 'One line', message: undefined })
  })

  it('skips expired and dismissed notices', () => {
    const now = new Date('2026-06-01')
    expect(
      resolveNotices([{ message: 'Old', until: '2026-01-01' }], { now })
    ).toHaveLength(0)
    expect(
      resolveNotices([{ message: 'Soon', until: '2026-12-01' }], { now })
    ).toHaveLength(1)
    expect(
      resolveNotices([{ id: 'gone', message: 'Bye' }], {
        dismissed: new Set(['gone']),
      })
    ).toHaveLength(0)
  })

  it('keeps ids stable for the same content', () => {
    const first = resolveNotices([{ message: 'Same' }])[0].id
    const second = resolveNotices([{ message: 'Same' }])[0].id
    expect(first).toBe(second)
  })

  it('filters notices by slot', () => {
    const notices = resolveNotices([
      { message: 'A', placement: { tab: 'usage' } },
      { message: 'B' },
    ])
    expect(
      noticesForSlot(notices, 'tab:usage').map(notice => notice.message)
    ).toEqual(['A'])
  })
})

describe('readDocNotices', () => {
  it('merges site notices with the attached meta and reads tags from the index', () => {
    const context = {
      resolveOf: () => ({
        preparedMeta: { parameters: { notices: ['Meta'] }, tags: ['meta'] },
      }),
      store: {
        storyIndex: { entries: { 'a--docs': { tags: ['status:new'] } } },
        projectAnnotations: { parameters: { siteNotices: ['Site'] } },
      },
    }
    expect(readDocNotices(context, 'a--docs')).toEqual({
      notices: ['Site', 'Meta'],
      tags: ['status:new'],
    })
  })

  it('handles pages without attached stories', () => {
    const context = {
      resolveOf: () => {
        throw new Error('No CSF file attached')
      },
    }
    expect(readDocNotices(context, null)).toEqual({ notices: [], tags: [] })
  })
})

describe('readDocNotices with an MDX page', () => {
  it('reads the referenced stories file before the Meta block attaches it', () => {
    const page = { meta: { title: 'Guides/Notices' } }
    const other = { meta: { title: 'Components/Alert' } }
    const context = {
      resolveOf: () => {
        throw new Error('No CSF file attached')
      },
      storyIdToCSFFile: new Map([
        ['alert--solid', other],
        ['notices--gallery', page],
      ]),
      store: {
        storyIndex: {
          entries: { 'notices--docs': { title: 'Guides/Notices', tags: [] } },
        },
        preparedMetaFromCSFFile: ({ csfFile }: { csfFile: typeof page }) => ({
          parameters: { notices: [csfFile.meta.title] },
        }),
      },
    }
    expect(readDocNotices(context, 'notices--docs').notices).toEqual([
      'Guides/Notices',
    ])
  })
})
