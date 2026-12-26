import type { Metadata } from 'next'
import { ErrorScreen } from '~/components/errors/ErrorScreen'
import { HomeNode } from '~/components/errors/HomeNode'
import { NOT_FOUND_MESSAGES } from '~/components/errors/_utils/messages'
import { pixelDrawMs } from '~/components/errors/_utils/pixel'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      messages={NOT_FOUND_MESSAGES}
      scene={<HomeNode start={pixelDrawMs('404') + 400} />}
    />
  )
}
