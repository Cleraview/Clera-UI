export const linePoints = (values: number[]) =>
  values.map((value, index) => [
    (index / (values.length - 1)) * 100,
    100 - value,
  ])
