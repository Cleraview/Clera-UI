import React from 'react'
import { LANDING_NOTICES } from '@/config/landingNotices'
import { resolveNotices } from '@/utils/notices'
import { DocNotice } from '@/blocks/landing/../notices/DocNotice'

export const LandingNotices: React.FC<{ group: string }> = ({ group }) => {
  const notices = resolveNotices(LANDING_NOTICES[group])
  if (!notices.length) return null
  return (
    <div className="mt-space-lg flex flex-col gap-space-sm">
      {notices.map(notice => (
        <DocNotice key={notice.id} notice={notice} />
      ))}
    </div>
  )
}
