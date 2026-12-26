'use client'

import { MDXProvider } from '@mdx-js/react'
import type React from 'react'
import type { MDXContent } from 'mdx/types'
import {
  CanvasPreferencesProvider,
  DocPageProvider,
  NoticeHeading,
  NoticesProvider,
  NoticeTitle,
  PageNotices,
  PlaygroundPreviewProvider,
  SITE_NOTICES,
} from '@clera/docs'
import type { NoticeInput } from '@clera/docs/notices'
import { DocsContextBridge } from '~/contexts/docs/DocsContext'
import {
  DocsPageProvider,
  useDocsPage,
} from '~/contexts/docs-page/DocsPageContext'
import type { StoriesModule } from '~/utils/storybook/types'
import { playgroundPreviewUrl } from '~/utils/preview/previewRoute'
import './doc-content.style.css'

const mdxComponents = {
  h1: NoticeTitle,
  h2: NoticeHeading,
}

const PageNoticesFrame: React.FC<{
  title?: string
  children: React.ReactNode
}> = ({ title, children }) => {
  const { meta } = useDocsPage()
  const notices = Array.isArray(meta.parameters.notices)
    ? (meta.parameters.notices as NoticeInput[])
    : []
  return (
    <NoticesProvider notices={[...SITE_NOTICES, ...notices]} tags={meta.tags}>
      <DocPageProvider
        title={meta.title || title}
        related={meta.parameters.related}
      >
        <CanvasPreferencesProvider key={meta.title || title}>
          <PageNotices />
          {children}
        </CanvasPreferencesProvider>
      </DocPageProvider>
    </NoticesProvider>
  )
}

const PreviewRoutes: React.FC<{
  previewSlug?: string
  children: React.ReactNode
}> = ({ previewSlug, children }) => {
  if (!previewSlug) return children
  return (
    <PlaygroundPreviewProvider previewUrl={playgroundPreviewUrl(previewSlug)}>
      {children}
    </PlaygroundPreviewProvider>
  )
}

export const docPage = (
  Content: MDXContent,
  loaded: unknown[],
  title?: string,
  previewSlug?: string
) => {
  const modules = loaded as StoriesModule[]
  const DocPage: React.FC = () => (
    <DocsPageProvider modules={modules}>
      <DocsContextBridge>
        <PreviewRoutes previewSlug={previewSlug}>
          <PageNoticesFrame title={title}>
            <MDXProvider components={mdxComponents}>
              <div className="doc-content">
                <Content />
              </div>
            </MDXProvider>
          </PageNoticesFrame>
        </PreviewRoutes>
      </DocsContextBridge>
    </DocsPageProvider>
  )
  return DocPage
}
