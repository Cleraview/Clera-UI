export type IssuePart = string | { issue: number }

export const splitIssueRefs = (text: string): IssuePart[] =>
  text
    .split(/(?<![\w/&])#(\d+)\b/)
    .map((part, index) => (index % 2 ? { issue: Number(part) } : part))
    .filter(part => part !== '')
