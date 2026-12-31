import React from 'react'
import type { Contributor } from '@/utils/changelog/changelogData'
import { contributorLabel } from '@/blocks/changelog/_utils/contributorLabel'
import { profileUrl } from '@/blocks/changelog/_utils/githubUrls'
import { ExternalLink } from '@/blocks/changelog/ExternalLink'

export const Contributors: React.FC<{ contributors: Contributor[] }> = ({
  contributors,
}) => {
  if (contributors.length === 0) return null
  return (
    <span className="inline-flex flex-wrap items-center gap-1 text-ds-label-sm text-ds-subtle">
      {contributors.map((contributor, index) => (
        <React.Fragment key={contributorLabel(contributor)}>
          {index > 0 && <span aria-hidden>,</span>}
          {contributor.handle ? (
            <ExternalLink
              href={profileUrl(contributor.handle)}
              label={`${contributorLabel(contributor)} on GitHub`}
              className="font-semibold"
            >
              {contributorLabel(contributor)}
            </ExternalLink>
          ) : (
            <span className="font-semibold text-ds-default">
              {contributorLabel(contributor)}
            </span>
          )}
        </React.Fragment>
      ))}
    </span>
  )
}
