import React from 'react'
import { FiGitCommit, FiGitPullRequest } from 'react-icons/fi'
import type { ChangeEntry } from '@/utils/changelog/changelogData'
import { commitUrl, pullUrl } from '@/blocks/changelog/_utils/githubUrls'
import { ExternalLink } from '@/blocks/changelog/ExternalLink'

const SHORT_SHA = 7

export const GithubRefs: React.FC<Pick<ChangeEntry, 'commit' | 'pr'>> = ({
  commit,
  pr,
}) => {
  if (!commit && !pr) return null
  return (
    <span className="inline-flex flex-wrap items-center gap-space-sm text-ds-label-sm">
      {pr && (
        <ExternalLink
          href={pullUrl(pr)}
          label={`Pull request ${pr} on GitHub`}
          className="inline-flex items-center gap-1"
        >
          <FiGitPullRequest aria-hidden className="size-3.5" />#{pr}
        </ExternalLink>
      )}
      {commit && (
        <ExternalLink
          href={commitUrl(commit)}
          label={`Commit ${commit.slice(0, SHORT_SHA)} on GitHub`}
          className="inline-flex items-center gap-1 rounded-md border border-ds-default bg-ds-elevation-surface-sunken px-1.5 py-0.5 font-(family-name:--font-code) text-ds-subtle no-underline! hover:border-ds-bold hover:text-ds-default"
        >
          <FiGitCommit aria-hidden className="size-3.5" />
          {commit.slice(0, SHORT_SHA)}
        </ExternalLink>
      )}
    </span>
  )
}
