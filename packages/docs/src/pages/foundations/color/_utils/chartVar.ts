export const chartVar = (name: string) =>
  name.startsWith('var(') || name.startsWith('#')
    ? name
    : `var(--chart-ds-${name})`
