import Link from 'next/link'
import { pages } from '~/content/index.generated'

export default function Home() {
  return (
    <main
      id="main"
      className="doc-content mx-auto max-w-3xl px-space-xl py-space-3xl"
    >
      <h1>Clera UI</h1>
      <p>
        A React design system with accessible components, charts and design
        tokens.
      </p>
      <h2>Pages</h2>
      <ul>
        {pages.map(page => (
          <li key={page.slug}>
            <Link href={`/${page.slug}/`}>
              {page.title.split('/').join(' / ')}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
