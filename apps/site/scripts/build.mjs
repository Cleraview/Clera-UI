import { runNext } from './_utils/next.mjs'

runNext(['build', '--webpack', ...process.argv.slice(2)])
