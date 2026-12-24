import type { NoticeInput } from '../utils/notices'

export const LANDING_NOTICES: Record<string, NoticeInput[]> = {
  'Getting Started': [
    {
      id: 'getting-started-unreleased',
      type: 'info',
      variant: 'solid',
      title: 'Not on npm yet',
      message:
        'Clera has not had its first release, so the install step works once the packages are published. Until then you can try every component here in the docs.',
    },
  ],
  Foundations: [
    {
      id: 'foundations-growing',
      type: 'info',
      variant: 'solid',
      title: 'More topics on the way',
      message:
        'Motion, iconography and grid guidance are still being written. The topics below are ready to use today.',
    },
  ],
}
