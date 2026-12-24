export const releaseAnchor = (id: string) =>
  `release-${id
    .replace(/^@[^/]+\//, '')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()}`
