import Link from 'next/link'
import { NavigationProgress } from '@clera/ui'
import '@clera/ui/styles/globals.css'

export const metadata = {
  title: 'Clera playground',
}

const navStyle = {
  display: 'flex',
  gap: 16,
  padding: 16,
  flexWrap: 'wrap' as const,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <NavigationProgress timeout={2000} />
        <nav style={navStyle}>
          <Link href="/">Home</Link>
          <Link href="/slow">Slow page</Link>
          <Link href="/slow?tab=2">Slow page tab 2</Link>
          <Link href="/fast">Fast page</Link>
          <Link href="/push">Push</Link>
          <Link href="/stuck">Stuck</Link>
          <a href="/legacy">Pages Router</a>
        </nav>
        <main style={{ padding: 16 }}>{children}</main>
      </body>
    </html>
  )
}
