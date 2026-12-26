import config from '@ui/config/site'

export const newIssueUrl = (title: string, repo = config.repoUrl) =>
  `${repo}/issues/new?title=${encodeURIComponent(title)}`
