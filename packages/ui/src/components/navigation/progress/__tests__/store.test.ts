import { navigationProgress, navigationStore } from '../store'

afterEach(() => navigationProgress.reset())

describe('navigation-progress/store', () => {
  it('stays active until every overlapping start is done', () => {
    navigationProgress.start()
    navigationProgress.start()
    expect(navigationProgress.isActive()).toBe(true)
    navigationProgress.done()
    expect(navigationProgress.isActive()).toBe(true)
    navigationProgress.done()
    expect(navigationProgress.isActive()).toBe(false)
  })

  it('finishes one start through the function it returns', () => {
    const finish = navigationProgress.start()
    finish()
    finish()
    expect(navigationProgress.isActive()).toBe(false)
  })

  it('tracks a promise until it settles either way', async () => {
    const ok = navigationProgress.track(Promise.resolve('page'))
    expect(navigationProgress.isActive()).toBe(true)
    await expect(ok).resolves.toBe('page')
    expect(navigationProgress.isActive()).toBe(false)

    const failed = navigationProgress.track(Promise.reject(new Error('nope')))
    await expect(failed).rejects.toThrow('nope')
    expect(navigationProgress.isActive()).toBe(false)
  })

  it('ends navigations on a url change but keeps tracked work running', async () => {
    let release = () => {}
    const work = navigationProgress.track(
      new Promise<void>(resolve => {
        release = resolve
      })
    )
    navigationProgress.start()
    navigationStore.finishNavigations()
    expect(navigationProgress.isActive()).toBe(true)
    release()
    await work
    expect(navigationProgress.isActive()).toBe(false)
  })

  it('notifies subscribers only when the active state flips', () => {
    const listener = jest.fn()
    const unsubscribe = navigationStore.subscribe(listener)
    navigationProgress.start()
    navigationProgress.start()
    expect(listener).toHaveBeenCalledTimes(1)
    navigationProgress.reset()
    expect(listener).toHaveBeenCalledTimes(2)
    unsubscribe()
    navigationProgress.start()
    expect(listener).toHaveBeenCalledTimes(2)
  })
})
