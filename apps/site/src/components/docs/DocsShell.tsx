import type React from 'react'
import { Sidebar } from '~/components/docs/Sidebar'

export const DocsShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <div className="mx-auto flex w-full max-w-[1440px]">
    <Sidebar />
    <main
      id="main"
      className="min-w-0 flex-1 px-space-xl pb-space-3xl lg:px-space-3xl"
    >
      {children}
    </main>
  </div>
)
