import Link from 'next/link'

export const getServerSideProps = async () => {
  await new Promise(resolve => setTimeout(resolve, 1500))
  return { props: {} }
}

export default function LegacySlow() {
  return (
    <main style={{ padding: 16 }}>
      <h1>Legacy slow page</h1>
      <Link href="/legacy">Back to Pages Router</Link>
    </main>
  )
}
