'use client'

import { useRouter } from 'next/navigation'
import { Button, withNavigationProgress } from '@clera/ui'

export default function PushPage() {
  const router = withNavigationProgress(useRouter())
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h1>Push</h1>
      <Button onClick={() => router.push('/slow')}>Go to slow page</Button>
    </div>
  )
}
