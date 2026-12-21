import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="doc-content max-w-3xl">
      <h1>Page not found</h1>
      <p>This page does not exist or has moved.</p>
      <p>
        <Link href="/">Go to the home page</Link>
      </p>
    </div>
  )
}
