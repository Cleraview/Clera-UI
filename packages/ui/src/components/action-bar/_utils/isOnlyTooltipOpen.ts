const OTHER_LAYERS =
  '[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"]'

export const isOnlyTooltipOpen = () =>
  Boolean(document.querySelector('[role="tooltip"]')) &&
  !document.querySelector(OTHER_LAYERS)
