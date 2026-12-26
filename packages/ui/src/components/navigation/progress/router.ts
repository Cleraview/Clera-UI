import { navigationProgress } from './store'

type NavigateMethod = (...args: never[]) => unknown

export interface NavigableRouter {
  push: NavigateMethod
  replace: NavigateMethod
}

const cache = new WeakMap<object, object>()

const leadsElsewhere = (href: unknown) => {
  if (typeof href !== 'string' || typeof window === 'undefined') return true
  const current = window.location
  const url = new URL(href, current.href)
  if (url.origin !== current.origin) return false
  return url.pathname !== current.pathname || url.search !== current.search
}

const isThenable = (value: unknown): value is PromiseLike<unknown> =>
  typeof (value as PromiseLike<unknown> | null)?.then === 'function'

const navigateWithProgress =
  (router: NavigableRouter, method: keyof NavigableRouter) =>
  (...args: unknown[]) => {
    const finish = leadsElsewhere(args[0]) ? navigationProgress.start() : null
    const result = (router[method] as (...input: unknown[]) => unknown)(...args)
    if (finish && isThenable(result)) result.then(finish, finish)
    return result
  }

export const withNavigationProgress = <T extends NavigableRouter>(
  router: T
): T => {
  const cached = cache.get(router)
  if (cached) return cached as T
  const push = navigateWithProgress(router, 'push')
  const replace = navigateWithProgress(router, 'replace')
  const wrapped = new Proxy(router, {
    get(target, prop, receiver) {
      if (prop === 'push') return push
      if (prop === 'replace') return replace
      const value = Reflect.get(target, prop, receiver)
      return typeof value === 'function' ? value.bind(target) : value
    },
  })
  cache.set(router, wrapped)
  return wrapped
}
