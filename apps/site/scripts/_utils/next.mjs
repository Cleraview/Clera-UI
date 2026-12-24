import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { buildContent } from '../build-content.mjs'

const HEAP_MB = 4096
const require = createRequire(import.meta.url)
const NEXT_BIN = require.resolve('next/dist/bin/next')

const withHeap = options =>
  [options, `--max-old-space-size=${HEAP_MB}`].filter(Boolean).join(' ')

export const runNext = async args => {
  await buildContent()
  const child = spawn(process.execPath, [NEXT_BIN, ...args], {
    stdio: 'inherit',
    env: { ...process.env, NODE_OPTIONS: withHeap(process.env.NODE_OPTIONS) },
  })
  for (const signal of ['SIGINT', 'SIGTERM'])
    process.on(signal, () => child.kill(signal))
  child.on('exit', (code, signal) => {
    if (signal) process.kill(process.pid, signal)
    else process.exit(code ?? 0)
  })
}
