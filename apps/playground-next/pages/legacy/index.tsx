import Link from 'next/link'
import { useRouter } from 'next/router'
import { Button, withNavigationProgress } from '@clera/ui'

export default function LegacyHome() {
  const router = withNavigationProgress(useRouter())
  return (
    <main
      style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 16 }}
    >
      <h1>Pages Router</h1>
      <Link href="/legacy/slow">Legacy slow page</Link>
      <Button onClick={() => router.push('/legacy/slow')}>
        Push legacy slow page
      </Button>
    </main>
  )
}
