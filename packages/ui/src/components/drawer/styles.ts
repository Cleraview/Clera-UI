export const styles = {
  portal: 'fixed inset-0 z-[9999]',
  portalModeless: 'pointer-events-none',
  drawerModeless: 'pointer-events-auto',
  overlay: 'absolute inset-0',
  overlayBlur: 'backdrop-blur-ds-overlay',
  overlayTint: 'absolute inset-0 bg-ds-elevation-surface-overlay',
  drawer:
    'absolute flex flex-col bg-ds-elevation-surface text-ds-body-md text-ds-default shadow-2xl outline-none',
  header: 'flex items-center gap-2 p-space-md border-b border-ds-default',
  closeButton:
    '-ms-space-xs p-space-xs rounded-full hover:bg-ds-inverse-subtle-hovered/20 transition-colors cursor-pointer',
  title: 'text-ds-heading-md font-semibold text-ds-default',
  head: 'p-space-md border-b',
  contentBase: 'flex-1 overflow-auto p-space-md',
  closeIcon: 'w-5 h-5 text-(--fill-ds-icon-subtle)',
}
