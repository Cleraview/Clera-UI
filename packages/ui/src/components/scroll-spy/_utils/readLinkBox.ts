export const readLinkBox = (root: HTMLElement, link: HTMLElement) => {
  const rootRect = root.getBoundingClientRect()
  const linkRect = link.getBoundingClientRect()
  return {
    top: linkRect.top - rootRect.top - root.clientTop + root.scrollTop,
    left: linkRect.left - rootRect.left - root.clientLeft + root.scrollLeft,
    height: linkRect.height,
    width: linkRect.width,
  }
}
