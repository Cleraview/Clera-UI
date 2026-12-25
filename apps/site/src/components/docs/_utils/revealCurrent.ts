export const revealCurrent = (container: HTMLElement | null) => {
  const link = container?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!container || !link) return
  const box = container.getBoundingClientRect()
  const row = link.getBoundingClientRect()
  if (row.top >= box.top && row.bottom <= box.bottom - box.height / 4) return
  container.scrollTop += row.top - box.top - box.height / 3
}
