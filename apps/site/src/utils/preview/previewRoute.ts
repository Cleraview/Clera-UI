export const PREVIEW_ROUTE = '/preview'

export const playgroundPreviewUrl = (slug: string) => (storyId: string) =>
  `${PREVIEW_ROUTE}/${slug}/?story=${encodeURIComponent(storyId)}&clera-playground`

export const isPreviewRoute = (pathname: string | null) =>
  pathname?.startsWith(`${PREVIEW_ROUTE}/`) ?? false
