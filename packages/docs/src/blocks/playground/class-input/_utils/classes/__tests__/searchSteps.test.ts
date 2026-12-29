import { SearchCancelled, runInSlices, runToEnd } from '..'
import type { SearchSteps } from '..'

function* countTo(last: number, visited: number[]): SearchSteps<number> {
  for (let count = 1; count <= last; count++) {
    visited.push(count)
    yield
  }
  return last
}

describe('search steps', () => {
  it('runs every step at once', () => {
    const visited: number[] = []
    expect(runToEnd(countTo(5, visited))).toBe(5)
    expect(visited).toEqual([1, 2, 3, 4, 5])
  })

  it('gives the page a turn between slices', async () => {
    const visited: number[] = []
    let hadTurn = false
    setTimeout(() => {
      hadTurn = true
    }, 0)
    const result = await runInSlices(
      countTo(3, visited),
      new AbortController().signal,
      0
    )
    expect(result).toBe(3)
    expect(hadTurn).toBe(true)
  })

  it('stops when the search is cancelled', async () => {
    const visited: number[] = []
    const controller = new AbortController()
    const running = runInSlices(countTo(1000, visited), controller.signal, 0)
    controller.abort()
    await expect(running).rejects.toBeInstanceOf(SearchCancelled)
    expect(visited.length).toBeLessThan(1000)
  })
})
