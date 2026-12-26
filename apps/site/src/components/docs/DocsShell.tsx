import type React from 'react'
import { SearchHighlightArea } from '~/components/docs/SearchHighlightArea'
import { MobileDocsNav, Sidebar } from '~/components/docs/Sidebar'
import { SiteFooter } from '~/components/layout/SiteFooter'

export const DocsShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <div className="flex w-full">
    <Sidebar />
    <div className="flex min-w-0 flex-1 flex-col">
      <MobileDocsNav />
      <main
        id="main"
        className="min-w-0 flex-1 overflow-x-clip px-space-xl pb-space-3xl lg:px-space-3xl"
      >
        <SearchHighlightArea className="mx-auto w-full max-w-[1040px] has-[[data-doc-tabs][data-wide]]:max-w-none">
          {children}
        </SearchHighlightArea>
      </main>
      <SiteFooter docs />
    </div>
  </div>
)
