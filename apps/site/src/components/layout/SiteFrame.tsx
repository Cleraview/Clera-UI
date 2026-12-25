'use client'

import type React from 'react'
import { NavigationProgress } from '@clera/ui'
import { AnnouncementBar } from '~/components/layout/AnnouncementBar'
import { SiteFooter } from '~/components/layout/SiteFooter'
import { useSiteChrome } from '~/contexts/site-chrome/SiteChromeContext'
import { SiteNav } from '~/components/layout/SiteNav'

export const SiteFrame: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { docs } = useSiteChrome()
  return (
    <>
      <NavigationProgress />
      <AnnouncementBar />
      <SiteNav />
      <div className="flex-1">{children}</div>
      {!docs && <SiteFooter />}
    </>
  )
}
