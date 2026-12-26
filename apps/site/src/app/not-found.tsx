import type { Metadata } from 'next'
import { ErrorScreen } from '~/components/errors/ErrorScreen'
import { HomeNode } from '~/components/errors/HomeNode'
import { pixelDrawMs } from '~/components/errors/_utils/pixel'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      lead="Bruh..."
      scene={<HomeNode start={pixelDrawMs('404') + 400} />}
    />
  )
}
