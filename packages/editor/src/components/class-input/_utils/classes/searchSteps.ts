export type SearchSteps<Result> = Generator<void, Result, void>

export const PAUSE_EVERY = 256

export const SLICE_BUDGET_MS = 6

export class SearchCancelled extends Error {
  constructor() {
    super('Search cancelled')
    this.name = 'SearchCancelled'
  }
}

export const runToEnd = <Result>(steps: SearchSteps<Result>): Result => {
  let step = steps.next()
  while (!step.done) step = steps.next()
  return step.value
}

const waitForNextTask = () =>
  new Promise<void>(resolve => {
    if (typeof MessageChannel === 'undefined') {
      setTimeout(resolve, 0)
      return
    }
    const channel = new MessageChannel()
    channel.port1.onmessage = () => {
      channel.port1.close()
      resolve()
    }
    channel.port2.postMessage(null)
  })

export const runInSlices = async <Result>(
  steps: SearchSteps<Result>,
  signal: AbortSignal,
  budgetMs = SLICE_BUDGET_MS
): Promise<Result> => {
  let sliceStart = performance.now()
  let step = steps.next()
  while (!step.done) {
    if (performance.now() - sliceStart >= budgetMs) {
      await waitForNextTask()
      sliceStart = performance.now()
    }
    if (signal.aborted) {
      steps.return(undefined as Result)
      throw new SearchCancelled()
    }
    step = steps.next()
  }
  return step.value
}
