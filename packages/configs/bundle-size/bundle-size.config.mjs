export const WARNING = { percent: 2, bytes: 500 }

export const SHOWN_CHANGE = { percent: 1, bytes: 100 }

export const HEADROOM_PERCENT = 10

export const PACKAGES = [
  {
    name: '@clera/ui',
    noun: 'component',
    index: 'packages/ui/dist/es/index.js',
    groups: ['form'],
  },
  {
    name: '@clera/charts',
    noun: 'chart',
    index: 'packages/charts/src/index.ts',
    groups: [],
  },
]

export const STYLESHEETS = [
  { name: 'styles.css', file: 'packages/ui/dist/es/clera-ui.css' },
]
