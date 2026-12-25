import { hostWindow } from '@/utils/tabs/docTabs'

const DESKTOP_QUERY = '(min-width: 1024px)'

export const subscribeDesktop = (onChange: () => void) => {
  const query = hostWindow().matchMedia?.(DESKTOP_QUERY)
  query?.addEventListener('change', onChange)
  return () => query?.removeEventListener('change', onChange)
}

export const readDesktop = () =>
  hostWindow().matchMedia?.(DESKTOP_QUERY).matches ?? true
