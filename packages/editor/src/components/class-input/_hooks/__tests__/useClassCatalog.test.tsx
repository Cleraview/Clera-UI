import { act, renderHook, waitFor } from '@testing-library/react'
import {
  loadClassCatalog,
  readClassCatalog,
} from '@editor/components/class-input/_utils/classes'
import { useClassCatalog } from '../useClassCatalog'

jest.mock('@editor/components/class-input/_utils/classes', () => ({
  loadClassCatalog: jest.fn(),
  readClassCatalog: jest.fn(),
}))

const mockedLoad = jest.mocked(loadClassCatalog)
const mockedRead = jest.mocked(readClassCatalog)

const CATALOG = { names: ['p-2'] } as unknown as ReturnType<
  typeof readClassCatalog
>

const deferred = () => {
  let resolve: (value: typeof CATALOG) => void = () => undefined
  let reject: (reason: Error) => void = () => undefined
  const promise = new Promise<typeof CATALOG>((onResolve, onReject) => {
    resolve = onResolve
    reject = onReject
  })
  return { promise, resolve, reject }
}

describe('useClassCatalog', () => {
  afterEach(() => jest.resetAllMocks())

  it('returns a catalog that is already loaded without fetching', () => {
    mockedRead.mockReturnValue(CATALOG)
    const { result } = renderHook(() => useClassCatalog())

    expect(result.current).toBe(CATALOG)
    expect(mockedLoad).not.toHaveBeenCalled()
  })

  it('loads the catalog when it is not ready yet', async () => {
    mockedRead.mockReturnValue(null)
    mockedLoad.mockResolvedValue(CATALOG)
    const { result } = renderHook(() => useClassCatalog())

    expect(result.current).toBeNull()
    await waitFor(() => expect(result.current).toBe(CATALOG))
    expect(mockedLoad).toHaveBeenCalledTimes(1)
  })

  it('stays empty when loading fails', async () => {
    mockedRead.mockReturnValue(null)
    const request = deferred()
    mockedLoad.mockReturnValue(request.promise)
    const { result } = renderHook(() => useClassCatalog())

    await act(async () => {
      request.reject(new Error('offline'))
      await request.promise.catch(() => undefined)
    })

    expect(result.current).toBeNull()
  })

  it('ignores a catalog that arrives after unmount', async () => {
    mockedRead.mockReturnValue(null)
    const request = deferred()
    mockedLoad.mockReturnValue(request.promise)
    const { result, unmount } = renderHook(() => useClassCatalog())
    unmount()

    await act(async () => {
      request.resolve(CATALOG)
      await request.promise
    })

    expect(result.current).toBeNull()
  })
})
