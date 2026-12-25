export const findElement = (selector: string) => {
  try {
    return document.querySelector<HTMLElement>(selector)
  } catch {
    return null
  }
}
