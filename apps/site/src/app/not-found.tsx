import Link from 'next/link'
import '~/components/docs/doc-content.style.css'

export default function NotFound() {
  return (
    <main
      id="main"
      className="doc-content mx-auto max-w-3xl px-space-xl py-space-3xl"
    >
      <h1>Page not found</h1>
      <p>This page does not exist or has moved.</p>
      <p>
        <Link href="/">Go to the home page</Link>
      </p>
    </main>
  )
}
