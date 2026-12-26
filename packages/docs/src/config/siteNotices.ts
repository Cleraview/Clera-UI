import type { NoticeInput } from '@/utils/notices/notices'

export const SITE_NOTICES: NoticeInput[] = [
  {
    id: 'site-under-development',
    type: 'warning',
    placement: 'header',
    icon: 'experimental',
    title: 'Under development',
    message:
      'Clera is still being built. Components and APIs may change before the first stable release.',
  },
]
