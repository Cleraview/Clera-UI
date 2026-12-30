export const addValue = (values: string[], value: string) =>
  values.includes(value) ? values : [...values, value]

export const removeValue = (values: string[], value: string) =>
  values.includes(value) ? values.filter(item => item !== value) : values
