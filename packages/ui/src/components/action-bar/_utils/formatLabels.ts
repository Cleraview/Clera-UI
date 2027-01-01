export const formatCount = (count: number, total?: number) =>
  total !== undefined && count >= total
    ? `All ${count} selected`
    : `${count} selected`

export const formatSelectAll = (total?: number) =>
  total === undefined ? 'Select all' : `Select all ${total}`
