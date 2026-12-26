'use client'

import { MDXProvider } from '@mdx-js/react'
import type React from 'react'
import type { MDXContent } from 'mdx/types'
import {
  DocPageProvider,
  NoticeHeading,
  NoticesProvider,
  NoticeTitle,
  PageNotices,
  SITE_NOTICES,
} from '@clera/docs'
import type { NoticeInput } from '@clera/docs/notices'
import { DocsContextBridge } from '~/contexts/docs/DocsContext'
import {
  DocsPageProvider,
  useDocsPage,
} from '~/contexts/docs-page/DocsPageContext'
import type { StoriesModule } from '~/utils/storybook/types'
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
        <PageNotices />
        {children}
      </DocPageProvider>
    </NoticesProvider>
  )
}

export const docPage = (
  Content: MDXContent,
  loaded: unknown[],
  title?: string
) => {
  const modules = loaded as StoriesModule[]
  const DocPage: React.FC = () => (
    <DocsPageProvider modules={modules}>
      <DocsContextBridge>
        <PageNoticesFrame title={title}>
          <MDXProvider components={mdxComponents}>
            <div className="doc-content">
              <Content />
            </div>
          </MDXProvider>
        </PageNoticesFrame>
      </DocsContextBridge>
    </DocsPageProvider>
  )
  return DocPage
}
