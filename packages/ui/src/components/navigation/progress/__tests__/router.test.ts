import { navigationProgress } from '../store'
import { withNavigationProgress } from '../router'

const createRouter = (result?: unknown) => ({
  push: jest.fn(() => result),
  replace: jest.fn(() => result),
  prefetch: jest.fn(function (this: unknown) {
    return this
  }),
  pathname: '/current',
})

afterEach(() => {
  navigationProgress.reset()
  window.history.replaceState(null, '', '/')
})

describe('navigation-progress/withNavigationProgress', () => {
  it('starts the bar for push and replace to another page', () => {
    const router = createRouter()
    const wrapped = withNavigationProgress(router)
    wrapped.push('/dashboard', { scroll: false } as never)
    expect(router.push).toHaveBeenCalledWith('/dashboard', { scroll: false })
    expect(navigationProgress.isActive()).toBe(true)
    navigationProgress.reset()
    wrapped.replace('/?tab=2')
    expect(navigationProgress.isActive()).toBe(true)
  })

  it('skips the bar for the same page and other origins', () => {
    const wrapped = withNavigationProgress(createRouter())
    wrapped.push('/')
    wrapped.push('/#section')
    wrapped.push('https://example.com/docs')
    expect(navigationProgress.isActive()).toBe(false)
  })

  it('starts for non string targets like url objects', () => {
    const wrapped = withNavigationProgress(createRouter())
    wrapped.push({ pathname: '/posts/[id]', query: { id: 1 } })
    expect(navigationProgress.isActive()).toBe(true)
  })

  it('finishes when the router returns a promise that settles', async () => {
    const wrapped = withNavigationProgress(createRouter(Promise.resolve(true)))
    const result = wrapped.push('/dashboard')
    expect(navigationProgress.isActive()).toBe(true)
    await result
    await Promise.resolve()
    expect(navigationProgress.isActive()).toBe(false)
  })

  it('keeps every other member and returns the same wrapper per router', () => {
    const router = createRouter()
    const wrapped = withNavigationProgress(router)
    expect(wrapped.pathname).toBe('/current')
    expect(wrapped.prefetch()).toBe(router)
    expect(withNavigationProgress(router)).toBe(wrapped)
  })
})

describe('navigation-progress/withNavigationProgress strict routers', () => {
  it('accepts routers with strictly typed push and replace', () => {
    const strict = {
      push: (href: string, options?: { scroll?: boolean }) => {
        void href
        void options
      },
      replace: (href: string) => {
        void href
      },
      refresh: () => {},
    }
    const wrapped: typeof strict = withNavigationProgress(strict)
    wrapped.push('/typed', { scroll: false })
    expect(navigationProgress.isActive()).toBe(true)
  })
})
