import { hostWindow } from '@/utils/tabs/docTabs'

export const readSearchParam = (name: string) =>
  new URLSearchParams(hostWindow().location.search).get(name) ?? undefined

export const writeSearchParams = (
  values: Record<string, string | undefined>
) => {
  const host = hostWindow()
  const url = new URL(host.location.href)
  for (const [name, value] of Object.entries(values)) {
    if (value) url.searchParams.set(name, value)
    else url.searchParams.delete(name)
  }
  host.history.replaceState(host.history.state, '', url)
}
