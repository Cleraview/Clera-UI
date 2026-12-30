export const isListType = (summary = '') => /\[\]$|^Array</.test(summary.trim())
