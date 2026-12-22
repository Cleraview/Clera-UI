import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DocContent } from '~/components/docs/DocContent'
import { pages } from '~/content/index.generated'

type Params = { slug: string[] }

export const dynamicParams = false

export const generateStaticParams = (): Params[] =>
  pages.map(page => ({ slug: page.slug.split('/') }))

const findPage = (slug: string[]) =>
  pages.find(page => page.slug === slug.join('/'))

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const page = findPage((await params).slug)
  return { title: page?.title.split('/').pop() }
}

export default async function DocRoute({
  params,
}: {
  params: Promise<Params>
}) {
  const page = findPage((await params).slug)
  if (!page) notFound()
  return <DocContent slug={page.slug} />
}
