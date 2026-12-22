'use client'

import type React from 'react'
import { pageComponents } from '~/content/pages.generated'

export const DocContent: React.FC<{ slug: string }> = ({ slug }) => {
  const Page = pageComponents[slug as keyof typeof pageComponents]
  return Page ? <Page /> : null
}
