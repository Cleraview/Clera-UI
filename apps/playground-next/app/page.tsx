import Link from 'next/link'

export default function HomePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h1>Home</h1>
      <a href="#details">Hash link</a>
      <Link href="/">Same page link</Link>
      <Link href="/slow" target="_blank">
        New tab link
      </Link>
      <a href="https://example.com">External link</a>
      <p id="details">Details</p>
    </div>
  )
}
