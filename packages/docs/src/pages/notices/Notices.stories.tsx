import type { Meta, StoryObj } from '@storybook/nextjs'
import { DocNotice } from '@/blocks/notices/DocNotice'
import { resolveNotices, type NoticeInput } from '@/utils/notices/notices'

const SAMPLES: NoticeInput[] = [
  {
    type: 'info',
    variant: 'solid',
    message: 'Inline notices sit inside the content column.',
  },
  {
    type: 'tip',
    layout: 'compact',
    variant: 'solid',
    title: 'Compact notices keep to a single line.',
  },
  {
    type: 'deprecated',
    layout: 'banner',
    message: 'Banner notices span the page and use the solid tone.',
    actions: [{ label: 'Open Alert', to: 'components-alert--docs' }],
  },
]

const NoticeGallery = () => (
  <div className="flex w-[640px] flex-col gap-space-md">
    {resolveNotices(SAMPLES).map(notice => (
      <DocNotice key={notice.id} notice={notice} />
    ))}
  </div>
)

const meta: Meta<typeof NoticeGallery> = {
  title: 'Guides/Statuses and Notices',
  component: NoticeGallery,
  tags: ['status:new'],
  parameters: {
    layout: 'centered',
    notices: [
      { type: 'new', variant: 'solid' },
      {
        id: 'notices-header',
        type: 'new',
        placement: 'header',
        icon: 'megaphone',
        title: 'Announcement bar',
        message: 'This sits above the site header from `placement: "header"`.',
        actions: [{ label: 'See placements', href: '#placements' }],
        closable: true,
      },
      {
        id: 'notices-page',
        type: 'info',
        placement: 'page',
        tone: 'light',
        icon: 'megaphone',
        title: 'Page notice',
        message:
          'This banner comes from `placement: "page"` and sits above the page header.',
        closable: true,
      },
      {
        id: 'notices-subtitle',
        type: 'tip',
        placement: 'subtitle',
        variant: 'solid',
        title: 'Subtitle notice',
        message: 'Placed right after the subtitle with an inline link.',
        link: {
          label: 'Read the Alert docs',
          href: '?path=/docs/components-alert--docs',
        },
      },
      {
        id: 'notices-tab',
        type: 'warning',
        placement: { tab: 'reference' },
        variant: 'solid',
        icon: 'book',
        title: 'Tab notice',
        message: 'Shown at the top of the Reference tab only.',
      },
      {
        id: 'notices-section',
        type: 'updated',
        placement: { section: 'actions-and-links' },
        variant: 'solid',
        title: 'Section notice',
        message: 'Attached to the Actions and links heading.',
        actions: [
          { label: 'Open Button', to: 'components-button--docs' },
          { label: 'Storybook docs', href: 'https://storybook.js.org/docs' },
        ],
      },
      {
        id: 'notices-custom',
        placement: { section: 'custom-content' },
        render: () => (
          <div className="rounded-lg border border-dashed border-ds-default p-space-md text-body-md text-ds-subtle">
            Anything returned from <code>render</code> lands here.
          </div>
        ),
      },
    ],
    docs: {
      description: {
        component:
          'Every notice on this page comes from the stories file parameters. Nothing is written as an Alert in the MDX.',
      },
    },
  },
}

export default meta

type Story = StoryObj<typeof meta>

export const Gallery: Story = {}
