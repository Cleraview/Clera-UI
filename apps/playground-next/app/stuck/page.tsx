'use client'

export default function StuckPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h1>Stuck</h1>
      <a href="/never" onClick={event => event.preventDefault()}>
        Cancelled link
      </a>
    </div>
  )
}
