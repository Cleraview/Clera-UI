import type { DocsPageValue, ResolvedMeta, StoriesModule } from './types'

export const isModule = (value: unknown): value is StoriesModule =>
  typeof value === 'object' && value !== null && 'default' in value

export const resolveMeta = (page: DocsPageValue, of: unknown): ResolvedMeta => {
  const module = isModule(of) ? of : undefined
  const meta = module?.default
  if (!meta) return page.meta
  return {
    title: meta.title ?? page.meta.title,
    component: meta.component,
    argTypes: meta.argTypes ?? {},
    parameters: meta.parameters ?? {},
    tags: meta.tags ?? [],
  }
}
