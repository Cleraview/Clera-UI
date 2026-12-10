export const dynamic = 'force-dynamic'

const DELAY = 1500

export default async function SlowPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>
}) {
  const { tab } = await searchParams
  await new Promise(resolve => setTimeout(resolve, DELAY))
  return <h1>Slow page{tab ? ` tab ${tab}` : ''}</h1>
}
