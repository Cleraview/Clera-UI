const CLASS_KEY = /className$/i
const CLASS_RECORD = /classNames$/i

export const isClassProp = (propName: string) => CLASS_KEY.test(propName)

export const holdsClasses = (propName: string, key?: string) => {
  if (key === undefined) return CLASS_KEY.test(propName)
  return CLASS_RECORD.test(propName) || CLASS_KEY.test(key)
}
