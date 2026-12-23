import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DocContent } from '~/components/docs/DocContent'
import { SITE_DESCRIPTION, SITE_NAME, socialMetadata } from '~/config/seo'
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
  if (!page) return {}
  const name = page.title.split('/').pop() ?? page.title
  const description = page.description
    ? `${page.description} ${name} docs, usage and props for ${SITE_NAME}.`
    : SITE_DESCRIPTION
  const url = `/${page.slug}/`
  return {
    title: name,
    description,
    alternates: { canonical: url },
    ...socialMetadata(`${name} · ${SITE_NAME}`, description, url, 'article'),
  }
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
