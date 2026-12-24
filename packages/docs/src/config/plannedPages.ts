export interface PlannedPage {
  group: string
  name: string
  category: string
  description: string
}

export const PLANNED_PAGES: PlannedPage[] = [
  {
    group: 'Components',
    name: 'Layout',
    category: 'layout',
    description:
      'Page shells with a header, sidebar and main area that adapt from phone to desktop.',
  },
  {
    group: 'Components',
    name: 'Grid',
    category: 'layout',
    description:
      'A responsive column grid that lines content up with the spacing scale.',
  },
  {
    group: 'Components',
    name: 'Panel',
    category: 'layout',
    description:
      'Resizable side and bottom panels for tools, details and inspectors.',
  },
  {
    group: 'Components',
    name: 'Messaging',
    category: 'chat-and-messaging',
    description:
      'A full chat thread with a composer, typing state and grouped messages.',
  },
  {
    group: 'Components',
    name: 'Spotlight',
    category: 'overlays',
    description:
      'Highlights one part of the page with a short tip to guide people through a new feature.',
  },
]
